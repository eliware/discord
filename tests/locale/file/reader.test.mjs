import { jest } from "@jest/globals";

const readFileSync = jest.fn(() => "{}");
jest.unstable_mockModule("fs", () => ({ readFileSync }));
const readLocaleFile = (await import("../../../src/locale/file/reader.mjs")).default;

describe("readLocaleFile", () => {
  it("reads one file with a custom reader", () => {
    const fsLib = { readFileSync: jest.fn().mockReturnValue('{"hello":"Hello"}') };
    expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib })).toEqual({
      file: "en-US.json",
      content: '{"hello":"Hello"}',
    });
    expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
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

  it("uses the default reader", () => {
    expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales" })).toEqual({
      file: "en-US.json",
      content: "{}",
    });
    expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
  });
});
