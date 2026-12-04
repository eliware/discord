import { jest } from "@jest/globals";

const readLocaleFile = (await import("../../../src/locale/file/reader.mjs")).default;

describe("readLocaleFile", () => {
  it("normalizes string content from a custom reader", () => {
    expect(
      readLocaleFile({
        file: "en-US.json",
        localesDir: "/locales",
        readFile: () => '{"hello":"Hello"}',
      }),
    ).toEqual({
      file: "en-US.json",
      content: '{"hello":"Hello"}',
    });
  });

  it("returns the custom reader result", () => {
    const result = { file: "en-US.json", content: { hello: "Hello" } };
    expect(
      readLocaleFile({ file: "en-US.json", localesDir: "/locales", readFile: () => result }),
    ).toBe(result);
  });

  it("reports a read failure and returns no result", () => {
    const error = new Error("read failed");
    const log = { error: jest.fn() };
    expect(
      readLocaleFile({
        file: "en-US.json",
        localesDir: "/locales",
        log,
        readFile: () => {
          throw error;
        },
      }),
    ).toBeUndefined();
    expect(log.error).toHaveBeenCalledWith(
      "Failed to load or parse locale file en-US.json:",
      error,
    );
  });
});
