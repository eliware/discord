import { jest } from "@jest/globals";

const readLocaleDirectory = jest.fn(() => []);
jest.unstable_mockModule("../../src/locale/directory-reader.mjs", () => ({
  default: readLocaleDirectory,
}));
const discoverLocaleFiles = (await import("../../src/locale/discovery.mjs")).default;

describe("discoverLocaleFiles", () => {
  const localesDir = "/locales";

  it("reads names from the directory reader", () => {
    const readDirectory = jest.fn(() => ["en-US.json"]);
    expect(discoverLocaleFiles({ localesDir, readDirectory })).toEqual({
      files: ["en-US.json"],
      localesDir,
    });
    expect(readDirectory).toHaveBeenCalledWith({ localesDir, fsLib: undefined });
  });

  it("uses the default directory reader", () => {
    readLocaleDirectory.mockReturnValue(["en-US.json"]);
    expect(discoverLocaleFiles()).toEqual({
      files: ["en-US.json"],
      localesDir: expect.any(String),
    });
    expect(readLocaleDirectory).toHaveBeenCalledWith({
      localesDir: expect.any(String),
      fsLib: undefined,
    });
  });

  it("returns no files when the directory is absent or unreadable", () => {
    const fsLib = { existsSync: jest.fn(() => false), readdirSync: jest.fn() };
    expect(discoverLocaleFiles({ localesDir, fsLib })).toEqual({ files: [], localesDir });
    expect(fsLib.readdirSync).not.toHaveBeenCalled();

    const readDirectory = jest.fn(() => {
      throw new Error("read failed");
    });
    expect(discoverLocaleFiles({ localesDir, readDirectory })).toEqual({
      files: [],
      localesDir,
    });
  });
});
