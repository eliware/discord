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
  ).toEqual({ message: "Hello", usedFallback: false, available: true });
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
  ).toEqual({ message: "fallback", usedFallback: true, available: false });
  expect(log.warn).not.toHaveBeenCalled();
  expect(log.error).not.toHaveBeenCalled();
});
