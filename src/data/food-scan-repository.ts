import {
  FoodScanRequestError,
  parseFoodScanResult,
  type FoodScanErrorCode,
  type FoodScanResult,
} from "../domain/food-scan";

const DEFAULT_TIMEOUT_MS = 30_000;
const FUNCTION_NAME = "food-scans";

interface FoodScanRepositoryConfig {
  supabaseUrl?: string;
  publishableKey?: string;
  functionName?: string;
  timeoutMs?: number;
  fetchImpl?: typeof fetch;
}

interface ErrorPayload {
  code?: FoodScanErrorCode;
  message?: string;
  retryable?: boolean;
  retryAfterSeconds?: number;
}

function readErrorPayload(value: unknown): ErrorPayload {
  if (!value || typeof value !== "object") return {};
  const error = (value as { error?: unknown }).error;
  if (!error || typeof error !== "object") return {};
  const payload = error as Record<string, unknown>;
  return {
    code: typeof payload.code === "string"
      ? (payload.code as FoodScanErrorCode)
      : undefined,
    message: typeof payload.message === "string" ? payload.message : undefined,
    retryable:
      typeof payload.retryable === "boolean" ? payload.retryable : undefined,
    retryAfterSeconds:
      typeof payload.retryAfterSeconds === "number"
        ? payload.retryAfterSeconds
        : undefined,
  };
}

function mapHttpError(status: number, payload: ErrorPayload): FoodScanRequestError {
  const retryAfterSeconds =
    payload.retryAfterSeconds ??
    (status === 429 ? 5 : undefined);

  if (status === 422) {
    return new FoodScanRequestError(
      "NO_FOOD",
      payload.message ?? "No food was detected in this photo.",
      { retryable: false },
    );
  }
  if (status === 429) {
    return new FoodScanRequestError(
      "RATE_LIMITED",
      payload.message ?? "Too many scan requests. Please wait and try again.",
      { retryable: true, retryAfterSeconds },
    );
  }
  if (status === 504) {
    return new FoodScanRequestError(
      "PROVIDER_TIMEOUT",
      payload.message ?? "The food recognition service timed out.",
      { retryable: true },
    );
  }
  if (status === 400 || status === 413) {
    return new FoodScanRequestError(
      "INVALID_IMAGE",
      payload.message ?? "The captured image is invalid or too large.",
      { retryable: true },
    );
  }
  if (status === 401 || status === 403 || status === 503) {
    return new FoodScanRequestError(
      payload.code ?? "PROVIDER_NOT_CONFIGURED",
      payload.message ?? "Food recognition is not configured yet.",
      { retryable: false },
    );
  }
  if (payload.code === "INVALID_PROVIDER_RESPONSE") {
    return new FoodScanRequestError(
      payload.code,
      payload.message ?? "The food recognition result was not valid JSON.",
      { retryable: true },
    );
  }
  return new FoodScanRequestError(
    payload.code ?? "PROVIDER_ERROR",
    payload.message ?? "The food recognition service failed.",
    { retryable: payload.retryable ?? true },
  );
}

export function createFoodScanRepository(
  config: FoodScanRepositoryConfig = {},
) {
  const supabaseUrl = config.supabaseUrl ?? import.meta.env.VITE_SUPABASE_URL;
  const publishableKey =
    config.publishableKey ?? import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
  const functionName = config.functionName ?? FUNCTION_NAME;
  const timeoutMs = config.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const fetchImpl = config.fetchImpl ?? fetch;

  async function recognize(
    image: Blob,
    signal?: AbortSignal,
  ): Promise<FoodScanResult> {
    if (!supabaseUrl || !publishableKey) {
      throw new FoodScanRequestError(
        "PROVIDER_NOT_CONFIGURED",
        "Supabase food recognition configuration is missing.",
        { retryable: false },
      );
    }

    const controller = new AbortController();
    let timedOut = false;
    const abortFromCaller = () => controller.abort(signal?.reason);

    if (signal?.aborted) {
      throw new FoodScanRequestError("CANCELLED", "Food scan was cancelled.", {
        retryable: true,
      });
    }
    signal?.addEventListener("abort", abortFromCaller, { once: true });
    const timeout = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);

    const body = new FormData();
    body.append("image", image, "meal.jpg");

    try {
      const response = await fetchImpl(
        `${supabaseUrl.replace(/\/$/, "")}/functions/v1/${functionName}`,
        {
          method: "POST",
          headers: {
            apikey: publishableKey,
            Authorization: `Bearer ${publishableKey}`,
          },
          body,
          signal: controller.signal,
        },
      );

      const payload: unknown = await response.json().catch(() => null);
      if (!response.ok) {
        throw mapHttpError(response.status, readErrorPayload(payload));
      }

      try {
        return parseFoodScanResult(payload);
      } catch (error) {
        throw new FoodScanRequestError(
          "INVALID_PROVIDER_RESPONSE",
          error instanceof Error
            ? error.message
            : "The food recognition result was invalid.",
          { retryable: true },
        );
      }
    } catch (error) {
      if (error instanceof FoodScanRequestError) throw error;
      if (signal?.aborted) {
        throw new FoodScanRequestError("CANCELLED", "Food scan was cancelled.", {
          retryable: true,
        });
      }
      if (timedOut) {
        throw new FoodScanRequestError(
          "PROVIDER_TIMEOUT",
          "Food recognition took too long.",
          { retryable: true },
        );
      }
      throw new FoodScanRequestError(
        "NETWORK_ERROR",
        error instanceof Error ? error.message : "Network request failed.",
        { retryable: true },
      );
    } finally {
      clearTimeout(timeout);
      signal?.removeEventListener("abort", abortFromCaller);
    }
  }

  return { recognize };
}

const defaultRepository = createFoodScanRepository();

export function recognizeFoodImage(image: Blob, signal?: AbortSignal) {
  return defaultRepository.recognize(image, signal);
}

export const DEMO_FOOD_SCAN_RESULT: FoodScanResult = {
  scanId: "demo-beef-noodle-soup",
  source: "demo",
  dishName: { en: "Beef Noodle Soup", zh: "牛肉面" },
  confidence: 0.92,
  servingWeightG: 550,
  caloriesKcal: 610,
  proteinG: 34,
  carbsG: 72,
  fatG: 18,
  ingredients: [
    { name: { en: "Noodles", zh: "面条" }, glyph: "noodles" },
    { name: { en: "Beef", zh: "牛肉" }, glyph: "beef" },
    { name: { en: "Bok choy", zh: "小白菜" }, glyph: "leaf" },
    { name: { en: "Spring onion", zh: "小葱" }, glyph: "onion" },
  ],
};
