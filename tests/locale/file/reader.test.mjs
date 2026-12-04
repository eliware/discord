import { jest } from "@jest/globals";

const readFileSync = jest.fn(() => "{}");
jest.unstable_mockModule("fs", () => ({ readFileSync }));
const readLocaleFile = (await import("../../../src/locale/file/reader.mjs")).default;

describe("readLocaleFile", () => {
  it("reads one file with custom or default readers", () => {
    const fsLib = { readFileSync: jest.fn().mockReturnValue('{"hello":"Hello"}') };
    expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib })).toEqual({
      file: "en-US.json",
      content: '{"hello":"Hello"}',
    });
    expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
    expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales" })).toEqual({
      file: "en-US.json",
      content: "{}",
    });
    expect(readFileSync).toHaveBeenCalled();
  });
});
