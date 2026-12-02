const FOOD_GLYPHS = [
  "apple",
  "beans",
  "beef",
  "berries",
  "bowl",
  "carrot",
  "cheese",
  "chicken",
  "citrus",
  "curry",
  "egg",
  "fish",
  "grain",
  "leaf",
  "noodles",
  "onion",
  "pancake",
  "pasta",
  "pie",
  "pizza",
  "rice",
  "salad",
  "sauce",
  "stew",
  "sushi",
  "taco",
  "tomato",
  "wrap",
  "yogurt",
] as const;

const glyphSet = new Set<string>(FOOD_GLYPHS);

export interface FoodScanResult {
  scanId: string;
  source: "ai";
  dishName: { en: string; zh: string };
  confidence: number;
  servingWeightG: number;
  caloriesKcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  ingredients: Array<{
    name: { en: string; zh: string };
    glyph: (typeof FOOD_GLYPHS)[number];
  }>;
}

export class FoodScanModelError extends Error {
  readonly code: "NO_FOOD" | "INVALID_PROVIDER_RESPONSE";

  constructor(code: "NO_FOOD" | "INVALID_PROVIDER_RESPONSE", message: string) {
    super(message);
    this.name = "FoodScanModelError";
    this.code = code;
  }
}

const localizedNameSchema = {
  type: "object",
  additionalProperties: false,
  properties: {
    en: { type: "string" },
    zh: { type: "string" },
  },
  required: ["en", "zh"],
} as const;

export const FOOD_SCAN_JSON_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    status: {
      type: "string",
      enum: ["recognized", "no_food"],
    },
    dishName: localizedNameSchema,
    confidence: { type: "number", minimum: 0, maximum: 1 },
    servingWeightG: { type: "number", minimum: 0 },
    caloriesKcal: { type: "number", minimum: 0 },
    proteinG: { type: "number", minimum: 0 },
    carbsG: { type: "number", minimum: 0 },
    fatG: { type: "number", minimum: 0 },
    ingredients: {
      type: "array",
      minItems: 0,
      maxItems: 12,
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          name: localizedNameSchema,
          glyph: { type: "string", enum: FOOD_GLYPHS },
        },
        required: ["name", "glyph"],
      },
    },
  },
  required: [
    "status",
    "dishName",
    "confidence",
    "servingWeightG",
    "caloriesKcal",
    "proteinG",
    "carbsG",
    "fatG",
    "ingredients",
  ],
} as const;

export const FOOD_SCAN_PROMPT = `
Analyse this meal photo for a consumer nutrition prototype.

Return one primary dish with English and Simplified Chinese names. Estimate the visible serving
weight and the nutrition for the whole visible serving: kcal, protein, carbohydrates and fat.
List the visible main ingredients with bilingual names and choose one controlled glyph per item.
Use beef for red meat/meatballs, chicken for poultry, fish for seafood, egg for eggs, cheese for
dairy, leaf for vegetables and herbs, carrot for root vegetables including potatoes, grain for
rice/grains, noodles for noodles/pasta, tomato for tomato, onion for onion/aromatics, sauce for
sauces/gravies, curry for mixed curries/stews, and bowl for anything else.
Confidence must be between 0 and 1 and should reflect visual uncertainty about both food identity
and portion size. If any edible food is visible, status must be "recognized", even when uncertain.
Only return status "no_food" when there is no edible food in the image; in that case use empty
strings for names, zero nutrition values and an empty ingredients array. Do not invent packaging
details or health claims. Return only the requested JSON object.
`.trim();

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function localizedText(value: unknown, field: string) {
  if (!isRecord(value)) throw new Error(`${field} must be an object`);
  if (typeof value.en !== "string" || typeof value.zh !== "string") {
    throw new Error(`${field} must contain en and zh strings`);
  }
  return { en: value.en.trim(), zh: value.zh.trim() };
}

function numberValue(value: unknown, field: string, minimum = 0) {
  if (typeof value !== "number" || !Number.isFinite(value) || value < minimum) {
    throw new Error(`${field} must be a number >= ${minimum}`);
  }
  return value;
}

export function parseModelContent(content: unknown): FoodScanResult {
  let parsed: unknown;
  if (isRecord(content)) {
    parsed = content;
  } else if (typeof content === "string" && content.trim()) {
    const cleaned = content
      .trim()
      .replace(/^```(?:json)?\s*/i, "")
      .replace(/\s*```$/, "");
    try {
      parsed = JSON.parse(cleaned);
    } catch {
      throw new FoodScanModelError(
        "INVALID_PROVIDER_RESPONSE",
        "The model output was not valid JSON.",
      );
    }
  } else {
    throw new FoodScanModelError(
      "INVALID_PROVIDER_RESPONSE",
      "The model returned no JSON content.",
    );
  }

  if (!isRecord(parsed)) {
    throw new FoodScanModelError(
      "INVALID_PROVIDER_RESPONSE",
      "The model output must be a JSON object.",
    );
  }
  if (parsed.status === "no_food") {
    throw new FoodScanModelError("NO_FOOD", "No food was detected.");
  }
  if (parsed.status !== "recognized") {
    throw new FoodScanModelError(
      "INVALID_PROVIDER_RESPONSE",
      "The model status was invalid.",
    );
  }

  try {
    const dishName = localizedText(parsed.dishName, "dishName");
    if (!dishName.en || !dishName.zh) {
      throw new Error("dishName must be non-empty");
    }
    const confidence = numberValue(parsed.confidence, "confidence");
    if (confidence > 1) throw new Error("confidence must be <= 1");
    const ingredientsValue = parsed.ingredients;
    if (!Array.isArray(ingredientsValue) || ingredientsValue.length === 0) {
      throw new Error("ingredients must be a non-empty array");
    }
    const ingredients = ingredientsValue.slice(0, 12).map((item, index) => {
      if (!isRecord(item)) {
        throw new Error(`ingredients[${index}] must be an object`);
      }
      const name = localizedText(item.name, `ingredients[${index}].name`);
      if (!name.en || !name.zh) {
        throw new Error(`ingredients[${index}].name must be non-empty`);
      }
      const glyph = typeof item.glyph === "string" && glyphSet.has(item.glyph)
        ? (item.glyph as (typeof FOOD_GLYPHS)[number])
        : "bowl";
      return { name, glyph };
    });

    return {
      scanId: crypto.randomUUID(),
      source: "ai",
      dishName,
      confidence,
      servingWeightG: Math.round(
        numberValue(parsed.servingWeightG, "servingWeightG"),
      ),
      caloriesKcal: Math.round(
        numberValue(parsed.caloriesKcal, "caloriesKcal"),
      ),
      proteinG: Math.round(numberValue(parsed.proteinG, "proteinG")),
      carbsG: Math.round(numberValue(parsed.carbsG, "carbsG")),
      fatG: Math.round(numberValue(parsed.fatG, "fatG")),
      ingredients,
    };
  } catch (error) {
    throw new FoodScanModelError(
      "INVALID_PROVIDER_RESPONSE",
      error instanceof Error ? error.message : "Invalid model response.",
    );
  }
}
