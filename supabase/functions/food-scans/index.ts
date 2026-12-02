import {
  FOOD_SCAN_JSON_SCHEMA,
  FOOD_SCAN_PROMPT,
  FoodScanModelError,
  type FoodScanResult,
  parseModelContent,
} from "./schema.ts";

const MAX_IMAGE_BYTES = 2_000_000;
const UPSTREAM_TIMEOUT_MS = 25_000;
const PRODUCTION_ORIGIN = "https://surpasshr.github.io";

function isAllowedOrigin(origin: string | null) {
  if (!origin) return false;
  return (
    origin === PRODUCTION_ORIGIN ||
    /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)
  );
}

class ScanHttpError extends Error {
  readonly status: number;
  readonly code: string;
  readonly retryable: boolean;
  readonly retryAfterSeconds?: number;

  constructor(
    status: number,
    code: string,
    message: string,
    options: { retryable?: boolean; retryAfterSeconds?: number } = {},
  ) {
    super(message);
    this.name = "ScanHttpError";
    this.status = status;
    this.code = code;
    this.retryable = options.retryable ?? status >= 500;
    this.retryAfterSeconds = options.retryAfterSeconds;
  }
}

function corsHeaders(origin: string | null) {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers":
      "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    Vary: "Origin",
  };
  if (origin && isAllowedOrigin(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function jsonResponse(
  body: unknown,
  status: number,
  origin: string | null,
  extraHeaders: Record<string, string> = {},
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(origin),
      ...extraHeaders,
    },
  });
}

function errorResponse(
  status: number,
  code: string,
  message: string,
  origin: string | null,
  options: { retryable?: boolean; retryAfterSeconds?: number } = {},
) {
  const headers: Record<string, string> = {};
  if (options.retryAfterSeconds) {
    headers["Retry-After"] = String(options.retryAfterSeconds);
  }
  return jsonResponse(
    {
      error: {
        code,
        message,
        retryable: options.retryable ?? false,
        ...(options.retryAfterSeconds
          ? { retryAfterSeconds: options.retryAfterSeconds }
          : {}),
      },
    },
    status,
    origin,
    headers,
  );
}

function toHex(bytes: Uint8Array) {
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join(
    "",
  );
}

async function sha256(value: string) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return toHex(new Uint8Array(digest));
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

async function consumeQuota(request: Request) {
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const ipSalt = Deno.env.get("FOOD_SCAN_IP_SALT");
  if (!supabaseUrl || !serviceKey || !ipSalt) {
    throw new ScanHttpError(
      503,
      "PROVIDER_NOT_CONFIGURED",
      "Food scan rate-limit configuration is missing.",
      { retryable: false },
    );
  }

  const dailyLimit = Number(Deno.env.get("FOOD_SCAN_DAILY_LIMIT") ?? "20");
  const cooldownSeconds = Number(
    Deno.env.get("FOOD_SCAN_COOLDOWN_SECONDS") ?? "10",
  );
  const ipHash = await sha256(`${ipSalt}:${clientIp(request)}`);
  const response = await fetch(
    `${supabaseUrl.replace(/\/$/, "")}/rest/v1/rpc/consume_food_scan_quota`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceKey,
        Authorization: `Bearer ${serviceKey}`,
      },
      body: JSON.stringify({
        p_ip_hash: ipHash,
        p_daily_limit: Number.isFinite(dailyLimit) ? dailyLimit : 20,
        p_cooldown_seconds: Number.isFinite(cooldownSeconds)
          ? cooldownSeconds
          : 10,
      }),
    },
  );

  if (!response.ok) {
    throw new ScanHttpError(
      503,
      "PROVIDER_ERROR",
      "The scan quota service is unavailable.",
      { retryable: true },
    );
  }

  const quota = (await response.json()) as {
    allowed?: boolean;
    retryAfterSeconds?: number;
  };
  if (quota.allowed !== true) {
    throw new ScanHttpError(
      429,
      "RATE_LIMITED",
      "Too many scan requests. Please wait and try again.",
      {
        retryable: true,
        retryAfterSeconds: quota.retryAfterSeconds ?? cooldownSeconds,
      },
    );
  }
}

function base64FromBytes(bytes: Uint8Array) {
  let binary = "";
  const chunkSize = 0x8000;
  for (let index = 0; index < bytes.length; index += chunkSize) {
    binary += String.fromCharCode(
      ...bytes.subarray(index, index + chunkSize),
    );
  }
  return btoa(binary);
}

interface ChatCompletionResponse {
  choices?: Array<{
    message?: {
      content?: unknown;
    };
  }>;
}

async function requestCompletion(
  endpoint: string,
  apiKey: string,
  model: string,
  imageDataUrl: string,
  responseFormat: unknown,
) {
  const userAgent = Deno.env.get("OPENAI_COMPAT_USER_AGENT") ??
    "NutriPal-Prototype/1.0";
  const sessionHeader = Deno.env.get("OPENAI_COMPAT_SESSION_HEADER");
  const reasoningEffort = Deno.env.get("OPENAI_COMPAT_REASONING_EFFORT");
  const configuredMaxTokens = Number(
    Deno.env.get("OPENAI_COMPAT_MAX_TOKENS") ?? "900",
  );
  return fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
      "User-Agent": userAgent,
      ...(sessionHeader ? { [sessionHeader]: crypto.randomUUID() } : {}),
    },
    body: JSON.stringify({
      model,
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: FOOD_SCAN_PROMPT },
            {
              type: "image_url",
              image_url: { url: imageDataUrl, detail: "auto" },
            },
          ],
        },
      ],
      response_format: responseFormat,
      max_tokens: Number.isFinite(configuredMaxTokens)
        ? configuredMaxTokens
        : 900,
      ...(reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
    }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
}

async function callVisionProvider(
  imageDataUrl: string,
): Promise<FoodScanResult> {
  const baseUrl = Deno.env.get("OPENAI_COMPAT_BASE_URL")?.replace(/\/+$/, "");
  const apiKey = Deno.env.get("OPENAI_COMPAT_API_KEY");
  const model = Deno.env.get("OPENAI_COMPAT_MODEL");
  if (!baseUrl || !apiKey || !model) {
    throw new ScanHttpError(
      503,
      "PROVIDER_NOT_CONFIGURED",
      "Food recognition credentials are not configured.",
      { retryable: false },
    );
  }

  const endpoint = `${baseUrl}/chat/completions`;
  const jsonSchemaFormat = {
    type: "json_schema",
    json_schema: {
      name: "nutripal_food_scan",
      strict: true,
      schema: FOOD_SCAN_JSON_SCHEMA,
    },
  };

  let response: Response;
  try {
    response = await requestCompletion(
      endpoint,
      apiKey,
      model,
      imageDataUrl,
      jsonSchemaFormat,
    );
    if (response.status === 400) {
      const errorText = await response.text();
      if (/response_format|json_schema/i.test(errorText)) {
        response = await requestCompletion(
          endpoint,
          apiKey,
          model,
          imageDataUrl,
          { type: "json_object" },
        );
      } else {
        throw new ScanHttpError(
          502,
          "PROVIDER_ERROR",
          "The vision provider rejected the request.",
          { retryable: true },
        );
      }
    }
  } catch (error) {
    if (error instanceof ScanHttpError) throw error;
    if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new ScanHttpError(
        504,
        "PROVIDER_TIMEOUT",
        "The vision provider timed out.",
        { retryable: true },
      );
    }
    throw new ScanHttpError(
      502,
      "PROVIDER_ERROR",
      "The vision provider could not be reached.",
      { retryable: true },
    );
  }

  if (!response.ok) {
    if (response.status === 401 || response.status === 403) {
      throw new ScanHttpError(
        503,
        "PROVIDER_NOT_CONFIGURED",
        "The vision provider credentials were rejected.",
        { retryable: false },
      );
    }
    throw new ScanHttpError(
      502,
      "PROVIDER_ERROR",
      "The vision provider returned an error.",
      { retryable: response.status === 429 || response.status >= 500 },
    );
  }

  let payload: ChatCompletionResponse;
  try {
    payload = (await response.json()) as ChatCompletionResponse;
  } catch {
    throw new ScanHttpError(
      502,
      "INVALID_PROVIDER_RESPONSE",
      "The vision provider returned invalid JSON.",
      { retryable: true },
    );
  }

  return parseModelContent(payload.choices?.[0]?.message?.content);
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  if (origin && !isAllowedOrigin(origin)) {
    return errorResponse(
      403,
      "FORBIDDEN_ORIGIN",
      "This origin is not allowed.",
      origin,
    );
  }
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: corsHeaders(origin) });
  }
  if (request.method !== "POST") {
    return errorResponse(
      405,
      "METHOD_NOT_ALLOWED",
      "Use POST with a multipart image.",
      origin,
    );
  }

  try {
    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (contentLength > MAX_IMAGE_BYTES + 200_000) {
      throw new ScanHttpError(
        413,
        "INVALID_IMAGE",
        "The image is too large.",
        { retryable: true },
      );
    }
    const form = await request.formData();
    const image = form.get("image");
    if (!(image instanceof File)) {
      throw new ScanHttpError(
        400,
        "INVALID_IMAGE",
        "A JPEG or PNG image is required.",
        { retryable: true },
      );
    }
    if (
      !["image/jpeg", "image/png", "image/webp"].includes(image.type) ||
      image.size <= 0 ||
      image.size > MAX_IMAGE_BYTES
    ) {
      throw new ScanHttpError(
        400,
        "INVALID_IMAGE",
        "The image type or size is invalid.",
        { retryable: true },
      );
    }

    await consumeQuota(request);
    const base64 = base64FromBytes(new Uint8Array(await image.arrayBuffer()));
    const imageDataUrl = `data:${image.type};base64,${base64}`;
    const result = await callVisionProvider(imageDataUrl);
    return jsonResponse(result, 200, origin);
  } catch (error) {
    if (error instanceof ScanHttpError) {
      return errorResponse(
        error.status,
        error.code,
        error.message,
        origin,
        {
          retryable: error.retryable,
          retryAfterSeconds: error.retryAfterSeconds,
        },
      );
    }
    if (error instanceof FoodScanModelError) {
      return errorResponse(
        error.code === "NO_FOOD" ? 422 : 502,
        error.code,
        error.message,
        origin,
        { retryable: error.code !== "NO_FOOD" },
      );
    }
    console.error(
      "food-scans failed",
      error instanceof Error ? error.name : "unknown",
    );
    return errorResponse(
      502,
      "PROVIDER_ERROR",
      "Food recognition failed.",
      origin,
      { retryable: true },
    );
  }
});
