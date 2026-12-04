import { jest } from "@jest/globals";

const readdirSync = jest.fn(() => []);
const readFileSync = jest.fn(() => "{}");
jest.unstable_mockModule("fs", () => ({ readdirSync, readFileSync }));
const readLocaleDirectory = (await import("../../src/locale/directory-reader.mjs")).default;
const readLocaleFile = (await import("../../src/locale/file/read.mjs")).default;

describe("readLocaleDirectory", () => {
  const localesDir = "/locales";

  afterEach(() => jest.clearAllMocks());

  it("returns directory entries with a custom reader", () => {
    const fsLib = { readdirSync: jest.fn(() => ["en-US.json"]) };
    expect(readLocaleDirectory({ localesDir, fsLib })).toEqual(["en-US.json"]);
    expect(fsLib.readdirSync).toHaveBeenCalledWith(localesDir);
  });

  it("uses the default reader", () => {
    expect(readLocaleDirectory()).toEqual([]);
    expect(readdirSync).toHaveBeenCalled();
  });

  it("reads locale files with the default file reader", () => {
    expect(readLocaleFile({ file: "en-US.json", localesDir })).toBe("{}");
    expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
  });
});
