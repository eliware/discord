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
});
