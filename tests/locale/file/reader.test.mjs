import { jest } from "@jest/globals";

const defaultReadFile = jest.fn(() => "{}");
jest.unstable_mockModule("../../../src/locale/file/read.mjs", () => ({ default: defaultReadFile }));
const readLocaleFile = (await import("../../../src/locale/file/reader.mjs")).default;

describe("readLocaleFile", () => {
  it("uses the default reader dependency", () => {
    const fsLib = {};
    expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib })).toEqual({
      file: "en-US.json",
      content: "{}",
    });
    expect(defaultReadFile).toHaveBeenCalledWith({
      file: "en-US.json",
      localesDir: "/locales",
      fsLib,
    });
  });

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
    const readFile = jest.fn(() => result);
    const fsLib = {};
    expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib, readFile })).toBe(
      result,
    );
    expect(readFile).toHaveBeenCalledWith({ file: "en-US.json", localesDir: "/locales", fsLib });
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
