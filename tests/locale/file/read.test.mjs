import { jest } from "@jest/globals";

const readFileSync = jest.fn(() => "{}");
jest.unstable_mockModule("fs", () => ({ readFileSync }));
const readLocaleFile = (await import("../../../src/locale/file/read.mjs")).default;
const readLocaleFileWithPolicy = (await import("../../../src/locale/file/reader.mjs")).default;

it("reads a locale file from its directory", () => {
  const fsLib = { readFileSync: jest.fn(() => "{}") };
  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib })).toBe("{}");
  expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("reads locale files with the default file reader", () => {
  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales" })).toBe("{}");
  expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("uses the default file reader for a locale file", () => {
  expect(readLocaleFileWithPolicy({ file: "fr-FR.json", localesDir: "/locales" })).toEqual({
    file: "fr-FR.json",
    content: "{}",
  });
  expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("fr-FR.json"), "utf8");
});
