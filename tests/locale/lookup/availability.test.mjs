import resolveLookupAvailability from "../../../src/locale/lookup/availability.mjs";

it("returns an available requested locale", () => {
  expect(resolveLookupAvailability({ locales: { "en-US": {} }, locale: "en-US" })).toBe("en-US");
});

it("returns no locale when the requested locale is unavailable", () => {
  expect(resolveLookupAvailability({ locales: {}, locale: "en-US" })).toBeUndefined();
});
