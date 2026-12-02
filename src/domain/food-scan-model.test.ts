import { describe, expect, it } from "vitest";
import {
  FoodScanModelError,
  parseModelContent,
} from "../../supabase/functions/food-scans/schema";

const modelResult = {
  status: "recognized",
  dishName: { en: "Beef Noodle Soup", zh: "牛肉面" },
  confidence: 0.88,
  servingWeightG: 520.4,
  caloriesKcal: 580.2,
  proteinG: 31.2,
  carbsG: 66.4,
  fatG: 17.1,
  ingredients: [
    { name: { en: "Noodles", zh: "面条" }, glyph: "noodles" },
    { name: { en: "Mystery", zh: "未知" }, glyph: "unknown" },
  ],
};

describe("Edge Function food scan model contract", () => {
  it("normalizes a recognized result and falls back an unknown glyph", () => {
    const result = parseModelContent(JSON.stringify(modelResult));
    expect(result.source).toBe("ai");
    expect(result.servingWeightG).toBe(520);
    expect(result.caloriesKcal).toBe(580);
    expect(result.ingredients[1].glyph).toBe("bowl");
    expect(result.scanId).toMatch(/[0-9a-f-]{36}/i);
  });

  it("accepts fenced JSON as a compatibility fallback", () => {
    const result = parseModelContent(
      "```json\n" + JSON.stringify(modelResult) + "\n```",
    );
    expect(result.dishName.en).toBe("Beef Noodle Soup");
  });

  it("turns no_food into a typed error", () => {
    expect(() =>
      parseModelContent(
        JSON.stringify({
          ...modelResult,
          status: "no_food",
          ingredients: [],
        }),
      ),
    ).toThrowError(
      expect.objectContaining<Partial<FoodScanModelError>>({ code: "NO_FOOD" }),
    );
  });

  it("rejects malformed or incomplete JSON", () => {
    expect(() => parseModelContent("not json")).toThrowError(
      expect.objectContaining<Partial<FoodScanModelError>>({
        code: "INVALID_PROVIDER_RESPONSE",
      }),
    );
    expect(() =>
      parseModelContent(JSON.stringify({ ...modelResult, ingredients: [] })),
    ).toThrowError(
      expect.objectContaining<Partial<FoodScanModelError>>({
        code: "INVALID_PROVIDER_RESPONSE",
      }),
    );
  });
});
