import { jest } from "@jest/globals";
import reportLookupFallback from "../../../src/locale/lookup/fallback-reporting.mjs";

it("does not report an available requested locale", () => {
  const log = { error: jest.fn(), warn: jest.fn() };
  reportLookupFallback({ locale: "en-US", usedFallback: false, available: true, log });
  expect(log.warn).not.toHaveBeenCalled();
  expect(log.error).not.toHaveBeenCalled();
});
