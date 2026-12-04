import resolveLocaleFallback from "../../src/locale/fallback.mjs";

describe("resolveLocaleFallback", () => {
  it("keeps an available locale", () => {
    expect(resolveLocaleFallback({ locale: "fr-FR", available: true })).toEqual({
      locale: "fr-FR",
      usedFallback: false,
    });
  });

  it("selects the default locale when the requested locale is missing", () => {
    expect(resolveLocaleFallback({ locale: "fr-FR", available: false })).toEqual({
      locale: "en-US",
      usedFallback: true,
    });
  });
});
