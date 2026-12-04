import { jest } from "@jest/globals";
import resolveLocaleLookupMessage from "../../../src/locale/lookup/message.mjs";

it("resolves the locale before it reads a message", () => {
  expect(
    resolveLocaleLookupMessage({
      locales: { "en-US": { hello: "Hello" } },
      locale: "en-US",
      key: "hello",
      defaultValue: "fallback",
      log: { error: jest.fn(), warn: jest.fn() },
    }),
  ).toBe("Hello");
});

it("returns fallback text when the fallback locale is unavailable", () => {
  const log = { error: jest.fn(), warn: jest.fn() };
  expect(
    resolveLocaleLookupMessage({
      locales: {},
      locale: "fr-FR",
      key: "hello",
      defaultValue: "fallback",
      log,
    }),
  ).toBe("fallback");
  expect(log.warn).toHaveBeenCalledWith('Locale "fr-FR" does not exist. Use the default locale.');
  expect(log.error).toHaveBeenCalled();
});
