import { jest } from "@jest/globals";
import resolveLookupAvailability from "../../../src/locale/lookup/availability.mjs";

it("returns an available selected locale without reporting a fallback", () => {
  const log = { error: jest.fn(), warn: jest.fn() };
  const fallback = { locale: "en-US", usedFallback: false };

  expect(
    resolveLookupAvailability({ locales: { "en-US": {} }, locale: "en-US", fallback, log }),
  ).toBe("en-US");
  expect(log.warn).not.toHaveBeenCalled();
  expect(log.error).not.toHaveBeenCalled();
});

it("returns no locale when the selected fallback is unavailable", () => {
  const log = { error: jest.fn(), warn: jest.fn() };
  expect(
    resolveLookupAvailability({
      locales: {},
      locale: "fr-FR",
      fallback: { locale: "en-US", usedFallback: true },
      log,
    }),
  ).toBeUndefined();
});
