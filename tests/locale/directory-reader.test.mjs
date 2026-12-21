import { jest } from "@jest/globals";

const readdirSync = jest.fn(() => []);
jest.unstable_mockModule("../../src/locale/file-system.mjs", () => ({ default: { readdirSync } }));
const readLocaleDirectory = (await import("../../src/locale/directory-reader.mjs")).default;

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
});
