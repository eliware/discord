import { jest } from "@jest/globals";
import reportLookupAvailability from "../../../src/locale/lookup/availability-reporting.mjs";

it("reports fallback and missing default locale conditions", () => {
  const log = { error: jest.fn(), warn: jest.fn() };
  reportLookupAvailability({ locale: "fr-FR", usedFallback: true, available: false, log });
  expect(log.warn).toHaveBeenCalledWith('Locale "fr-FR" does not exist. Use the default locale.');
  expect(log.error).toHaveBeenCalledWith(
    'Default locale "en-US" does not exist. Return the supplied text.',
  );
});

it("does not report an available requested locale", () => {
  const log = { error: jest.fn(), warn: jest.fn() };
  reportLookupAvailability({ locale: "en-US", usedFallback: false, available: true, log });
  expect(log.warn).not.toHaveBeenCalled();
  expect(log.error).not.toHaveBeenCalled();
});
