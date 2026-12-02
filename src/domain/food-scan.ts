import {
  FOOD_GLYPH_NAMES,
  type FoodGlyphName,
} from "./food-glyph";

export interface LocalizedText {
  en: string;
  zh: string;
}

export type FoodScanSource = "ai" | "demo";

export interface FoodScanIngredient {
  name: LocalizedText;
  glyph: FoodGlyphName;
}

export interface FoodScanResult {
  scanId: string;
  source: FoodScanSource;
  dishName: LocalizedText;
  confidence: number;
  servingWeightG: number;
  caloriesKcal: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  ingredients: FoodScanIngredient[];
}

export type FoodScanErrorCode =
  | "CANCELLED"
  | "CAPTURE_FAILED"
  | "INVALID_IMAGE"
  | "NO_FOOD"
  | "RATE_LIMITED"
  | "PROVIDER_TIMEOUT"
  | "PROVIDER_NOT_CONFIGURED"
  | "PROVIDER_ERROR"
  | "INVALID_PROVIDER_RESPONSE"
  | "NETWORK_ERROR"
  | "UNKNOWN";

export class FoodScanRequestError extends Error {
  readonly code: FoodScanErrorCode;
  readonly retryable: boolean;
  readonly retryAfterSeconds?: number;

  constructor(
    code: FoodScanErrorCode,
    message: string,
    options: { retryable?: boolean; retryAfterSeconds?: number } = {},
  ) {
    super(message);
    this.name = "FoodScanRequestError";
    this.code = code;
    this.retryable = options.retryable ?? true;
    this.retryAfterSeconds = options.retryAfterSeconds;
  }
}

const GLYPHS = new Set<string>(FOOD_GLYPH_NAMES);

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function parseLocalizedText(value: unknown, field: string): LocalizedText {
  if (!isRecord(value)) throw new Error(`${field} must be an object`);
  const { en, zh } = value;
  if (typeof en !== "string" || !en.trim()) {
    throw new Error(`${field}.en must be a non-empty string`);
  }
  if (typeof zh !== "string" || !zh.trim()) {
    throw new Error(`${field}.zh must be a non-empty string`);
  }
  return { en: en.trim(), zh: zh.trim() };
}

function parseNonNegativeNumber(value: unknown, field: string): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value < 0) {
    throw new Error(`${field} must be a non-negative number`);
  }
  return value;
}

export function parseFoodScanResult(value: unknown): FoodScanResult {
  if (!isRecord(value)) throw new Error("Food scan result must be an object");

  if (typeof value.scanId !== "string" || !value.scanId.trim()) {
    throw new Error("scanId must be a non-empty string");
  }
  if (value.source !== "ai" && value.source !== "demo") {
    throw new Error("source must be ai or demo");
  }
  if (
    typeof value.confidence !== "number" ||
    !Number.isFinite(value.confidence) ||
    value.confidence < 0 ||
    value.confidence > 1
  ) {
    throw new Error("confidence must be between 0 and 1");
  }
  if (!Array.isArray(value.ingredients) || value.ingredients.length === 0) {
    throw new Error("ingredients must be a non-empty array");
  }

  const ingredients = value.ingredients.map((ingredient, index) => {
    if (!isRecord(ingredient)) {
      throw new Error(`ingredients[${index}] must be an object`);
    }
    const glyph =
      typeof ingredient.glyph === "string" && GLYPHS.has(ingredient.glyph)
        ? (ingredient.glyph as FoodGlyphName)
        : "bowl";
    return {
      name: parseLocalizedText(ingredient.name, `ingredients[${index}].name`),
      glyph,
    };
  });

  return {
    scanId: value.scanId.trim(),
    source: value.source,
    dishName: parseLocalizedText(value.dishName, "dishName"),
    confidence: value.confidence,
    servingWeightG: parseNonNegativeNumber(
      value.servingWeightG,
      "servingWeightG",
    ),
    caloriesKcal: parseNonNegativeNumber(value.caloriesKcal, "caloriesKcal"),
    proteinG: parseNonNegativeNumber(value.proteinG, "proteinG"),
    carbsG: parseNonNegativeNumber(value.carbsG, "carbsG"),
    fatG: parseNonNegativeNumber(value.fatG, "fatG"),
    ingredients,
  };
}
