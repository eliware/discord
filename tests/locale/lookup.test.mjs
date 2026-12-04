import { jest } from "@jest/globals";
import createLocaleLookup from "../../src/locale/lookup.mjs";
import { log } from "@eliware/common/log";

describe("createLocaleLookup", () => {
  it("uses default arguments for fallback text and logging", () => {
    const msg = createLocaleLookup({ "en-US": { hello: "Hello" } });
    expect(msg("en-US", "hello")).toBe("Hello");
  });

  it("uses supplied fallback text and logger", () => {
    const customLog = { error: jest.fn(), warn: jest.fn() };
    const msg = createLocaleLookup({});
    expect(msg("en-US", "hello", "fallback", customLog)).toBe("fallback");
    expect(customLog.error).toHaveBeenCalledWith(
      'Default locale "en-US" does not exist. Return the supplied text.',
    );
  });

  it("uses the default logger when the caller omits it", () => {
    const msg = createLocaleLookup({ "en-US": { hello: "Hello" } });
    expect(msg("en-US", "hello", undefined)).toBe("Hello");
    expect(log).toBeDefined();
  });

  it("uses the default locale when the requested locale is missing", () => {
    const customLog = { error: jest.fn(), warn: jest.fn() };
    const msg = createLocaleLookup({ "en-US": { hello: "Hello" } });
    expect(msg("fr-FR", "hello", "fallback", customLog)).toBe("Hello");
    expect(customLog.warn).toHaveBeenCalledWith(
      'Locale "fr-FR" does not exist. Use the default locale.',
    );
  });

  it("falls back when the requested locale name is inherited", () => {
    const customLog = { error: jest.fn(), warn: jest.fn() };
    const msg = createLocaleLookup({ "en-US": { hello: "Hello" } });
    expect(msg("constructor", "hello", undefined, customLog)).toBe("Hello");
  });

  it("reads own locale names such as __proto__", () => {
    const locales = Object.create(null);
    locales.__proto__ = { hello: "Hello" };
    const msg = createLocaleLookup(locales);
    expect(msg("__proto__", "hello")).toBe("Hello");
  });
});
