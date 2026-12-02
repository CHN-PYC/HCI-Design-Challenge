import { describe, expect, it } from "vitest";
import {
  FoodScanRequestError,
  parseFoodScanResult,
} from "./food-scan";

const validResult = {
  scanId: "scan-1",
  source: "ai",
  dishName: { en: "Beef Noodle Soup", zh: "牛肉面" },
  confidence: 0.88,
  servingWeightG: 520,
  caloriesKcal: 580,
  proteinG: 31,
  carbsG: 66,
  fatG: 17,
  ingredients: [
    { name: { en: "Noodles", zh: "面条" }, glyph: "noodles" },
    { name: { en: "Beef", zh: "牛肉" }, glyph: "beef" },
  ],
};

describe("food scan contract", () => {
  it("accepts the strict result shape and normalizes an unknown glyph", () => {
    const parsed = parseFoodScanResult({
      ...validResult,
      ingredients: [
        {
          name: { en: "Mystery", zh: "未知食材" },
          glyph: "not-a-glyph",
        },
      ],
    });

    expect(parsed.ingredients[0].glyph).toBe("bowl");
    expect(parsed.dishName).toEqual(validResult.dishName);
  });

  it.each([
    ["missing scan id", { ...validResult, scanId: "" }],
    ["invalid source", { ...validResult, source: "mock" }],
    ["invalid confidence", { ...validResult, confidence: 1.1 }],
    ["negative calories", { ...validResult, caloriesKcal: -1 }],
    ["empty ingredients", { ...validResult, ingredients: [] }],
    ["missing localized text", { ...validResult, dishName: { en: "Soup" } }],
  ])("rejects %s", (_label, value) => {
    expect(() => parseFoodScanResult(value)).toThrow();
  });

  it("carries retry metadata on request errors", () => {
    const error = new FoodScanRequestError("RATE_LIMITED", "Wait", {
      retryAfterSeconds: 12,
    });
    expect(error.code).toBe("RATE_LIMITED");
    expect(error.retryAfterSeconds).toBe(12);
    expect(error.retryable).toBe(true);
  });
});
