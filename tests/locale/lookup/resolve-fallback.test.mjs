import { jest } from "@jest/globals";
import resolveLookupFallback from "../../../src/locale/lookup/resolve-fallback.mjs";

describe("resolveLookupFallback", () => {
  it("returns an available requested locale", () => {
    const log = { error: jest.fn(), warn: jest.fn() };
    expect(resolveLookupFallback({ locales: { "en-US": {} }, locale: "en-US", log })).toBe("en-US");
    expect(log.warn).not.toHaveBeenCalled();
    expect(log.error).not.toHaveBeenCalled();
  });

  it("reports a missing locale and missing default locale", () => {
    const log = { error: jest.fn(), warn: jest.fn() };
    expect(resolveLookupFallback({ locales: {}, locale: "fr-FR", log })).toBeUndefined();
    expect(log.warn).toHaveBeenCalledWith('Locale "fr-FR" does not exist. Use the default locale.');
    expect(log.error).toHaveBeenCalledWith(
      'Default locale "en-US" does not exist. Return the supplied text.',
    );
  });
});
