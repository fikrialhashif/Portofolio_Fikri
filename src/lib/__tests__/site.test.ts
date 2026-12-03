import { describe, expect, it } from "vitest";
import { getSiteUrl } from "../site";

describe("getSiteUrl", () => {
  it("falls back to localhost", () => {
    expect(getSiteUrl({}).href).toBe("http://localhost:3000/");
  });
  it("uses the Vercel production URL", () => {
    expect(getSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app" }).href).toBe("https://x.vercel.app/");
  });
  it("prefers NEXT_PUBLIC_SITE_URL over everything", () => {
    expect(
      getSiteUrl({
        NEXT_PUBLIC_SITE_URL: "https://fikri.dev",
        VERCEL_PROJECT_PRODUCTION_URL: "x.vercel.app",
      }).href,
    ).toBe("https://fikri.dev/");
  });
});
