import { jest } from "@jest/globals";
import lookupLocaleMessage from "../../src/locale/message.mjs";

describe("lookupLocaleMessage", () => {
  it("returns a message from the selected locale map", () => {
    expect(
      lookupLocaleMessage({
        messageMap: { hello: "Hello" },
        locale: "en-US",
        key: "hello",
        defaultValue: "fallback",
        log: { warn: jest.fn() },
      }),
    ).toBe("Hello");
  });

  it("returns fallback text and logs a missing key", () => {
    const log = { warn: jest.fn() };
    expect(
      lookupLocaleMessage({
        messageMap: { hello: "Hello" },
        locale: "en-US",
        key: "missing",
        defaultValue: "fallback",
        log,
      }),
    ).toBe("fallback");
    expect(log.warn).toHaveBeenCalledWith(
      'Key "missing" is missing from locale "en-US". Return the supplied text.',
    );
  });

  it("treats inherited message keys as missing", () => {
    const log = { warn: jest.fn() };
    expect(
      lookupLocaleMessage({
        messageMap: { hello: "Hello" },
        locale: "en-US",
        key: "constructor",
        defaultValue: "fallback",
        log,
      }),
    ).toBe("fallback");
  });
});
