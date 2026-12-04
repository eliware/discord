import resolveLookupFallback from "../../../src/locale/lookup/resolve-fallback.mjs";

describe("resolveLookupFallback", () => {
  it("selects the requested locale when available", () => {
    expect(resolveLookupFallback({ locales: { "fr-FR": {} }, locale: "fr-FR" })).toEqual({
      locale: "fr-FR",
      usedFallback: false,
    });
  });

  it("selects the default locale when the requested locale is missing", () => {
    expect(resolveLookupFallback({ locales: { "en-US": {} }, locale: "fr-FR" })).toEqual({
      locale: "en-US",
      usedFallback: true,
    });
  });

  it("returns no locale when the requested and default locales are missing", () => {
    expect(resolveLookupFallback({ locales: {}, locale: "fr-FR" })).toEqual({
      locale: undefined,
      usedFallback: true,
    });
  });
});
