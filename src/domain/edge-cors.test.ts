import { describe, expect, it } from "vitest";
import { isAllowedOrigin } from "../../supabase/functions/food-scans/cors";

describe("food scan Edge Function CORS", () => {
  it.each([
    "https://surpasshr.github.io",
    "https://gp.hrfuqiang.top",
    "http://localhost:5173",
    "http://127.0.0.1:5175",
  ])("allows %s", (origin) => {
    expect(isAllowedOrigin(origin)).toBe(true);
  });

  it("allows an explicitly configured production origin", () => {
    expect(
      isAllowedOrigin(
        "https://preview.example.com",
        "https://surpasshr.github.io, https://preview.example.com",
      ),
    ).toBe(true);
  });

  it.each(["https://evil.example", "http://localhost.evil.example", "null"])(
    "rejects %s",
    (origin) => {
      expect(isAllowedOrigin(origin)).toBe(false);
    },
  );
});
