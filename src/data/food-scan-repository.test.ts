import { describe, expect, it, vi } from "vitest";
import { FoodScanRequestError } from "../domain/food-scan";
import { createFoodScanRepository } from "./food-scan-repository";

const result = {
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
  ],
};

function createRepository(response: Response) {
  const fetchImpl = vi.fn().mockResolvedValue(response);
  const repository = createFoodScanRepository({
    supabaseUrl: "https://example.supabase.co",
    publishableKey: "publishable-key",
    fetchImpl: fetchImpl as unknown as typeof fetch,
  });
  return { repository, fetchImpl };
}

describe("food scan repository", () => {
  it("posts a multipart image with Supabase auth and parses strict JSON", async () => {
    const { repository, fetchImpl } = createRepository(
      new Response(JSON.stringify(result), { status: 200 }),
    );
    const image = new Blob(["meal"], { type: "image/jpeg" });

    await expect(repository.recognize(image)).resolves.toMatchObject({
      scanId: "scan-1",
      dishName: { en: "Beef Noodle Soup", zh: "牛肉面" },
    });

    expect(fetchImpl).toHaveBeenCalledWith(
      "https://example.supabase.co/functions/v1/food-scans",
      expect.objectContaining({
        method: "POST",
        headers: {
          apikey: "publishable-key",
          Authorization: "Bearer publishable-key",
        },
      }),
    );
    const options = fetchImpl.mock.calls[0][1] as RequestInit;
    expect(options.body).toBeInstanceOf(FormData);
  });

  it("maps rate-limit retry metadata", async () => {
    const { repository } = createRepository(
      new Response(
        JSON.stringify({
          error: {
            code: "RATE_LIMITED",
            message: "Too many scans",
            retryable: true,
            retryAfterSeconds: 8,
          },
        }),
        { status: 429 },
      ),
    );

    await expect(
      repository.recognize(new Blob(["meal"], { type: "image/jpeg" })),
    ).rejects.toMatchObject({
      code: "RATE_LIMITED",
      retryAfterSeconds: 8,
    } satisfies Partial<FoodScanRequestError>);
  });

  it("maps no-food responses without retrying", async () => {
    const { repository } = createRepository(
      new Response(
        JSON.stringify({
          error: { code: "NO_FOOD", message: "No food detected" },
        }),
        { status: 422 },
      ),
    );

    await expect(
      repository.recognize(new Blob(["meal"], { type: "image/jpeg" })),
    ).rejects.toMatchObject({ code: "NO_FOOD", retryable: false });
  });

  it("rejects malformed provider JSON", async () => {
    const { repository } = createRepository(
      new Response(JSON.stringify({ nope: true }), { status: 200 }),
    );

    await expect(
      repository.recognize(new Blob(["meal"], { type: "image/jpeg" })),
    ).rejects.toMatchObject({ code: "INVALID_PROVIDER_RESPONSE" });
  });
});
