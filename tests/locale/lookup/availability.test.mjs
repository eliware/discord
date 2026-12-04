import resolveLookupAvailability from "../../../src/locale/lookup/availability.mjs";

it("returns the available locale selected by the fallback", () => {
  const fallback = { locale: "en-US", usedFallback: false };

  expect(resolveLookupAvailability({ locales: { "en-US": {} }, fallback })).toBe("en-US");
});

it("returns no locale when the selected fallback is unavailable", () => {
  expect(
    resolveLookupAvailability({
      locales: {},
      fallback: { locale: "en-US", usedFallback: true },
    }),
  ).toBeUndefined();
});
