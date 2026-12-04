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
