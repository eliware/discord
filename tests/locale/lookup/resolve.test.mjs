import { jest } from "@jest/globals";
import resolveLocaleLookup from "../../../src/locale/lookup/resolve.mjs";

describe("resolveLocaleLookup", () => {
  const log = { error: jest.fn(), warn: jest.fn() };

  afterEach(() => jest.clearAllMocks());

  it("uses the requested locale when it exists", () => {
    expect(
      resolveLocaleLookup({
        locales: { "en-US": { hello: "Hello" } },
        locale: "en-US",
        key: "hello",
        defaultValue: "fallback",
        log,
      }),
    ).toBe("Hello");
  });

  it("uses the default locale when the requested locale is missing", () => {
    expect(
      resolveLocaleLookup({
        locales: { "en-US": { hello: "Hello" } },
        locale: "fr-FR",
        key: "hello",
        defaultValue: "fallback",
        log,
      }),
    ).toBe("Hello");
    expect(log.warn).toHaveBeenCalledWith('Locale "fr-FR" does not exist. Use the default locale.');
  });

  it("returns fallback text when the default locale is missing", () => {
    expect(
      resolveLocaleLookup({
        locales: {},
        locale: "en-US",
        key: "hello",
        defaultValue: "fallback",
        log,
      }),
    ).toBe("fallback");
    expect(log.error).toHaveBeenCalledWith(
      'Default locale "en-US" does not exist. Return the supplied text.',
    );
  });

  it("falls back when the requested locale name is inherited", () => {
    expect(
      resolveLocaleLookup({
        locales: { "en-US": { hello: "Hello" } },
        locale: "constructor",
        key: "hello",
        defaultValue: "fallback",
        log,
      }),
    ).toBe("Hello");
  });

  it("reads own locale names such as __proto__", () => {
    const locales = Object.create(null);
    locales.__proto__ = { hello: "Hello" };
    expect(
      resolveLocaleLookup({
        locales,
        locale: "__proto__",
        key: "hello",
        defaultValue: "fallback",
        log,
      }),
    ).toBe("Hello");
  });
});
