import { jest } from "@jest/globals";

const readFileSync = jest.fn(() => "{}");
jest.unstable_mockModule("fs", () => ({ readFileSync }));
const readLocaleFile = (await import("../../../src/locale/file/read.mjs")).default;

it("reads a locale file from its directory", () => {
  const fsLib = { readFileSync: jest.fn(() => "{}") };
  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib })).toBe("{}");
  expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("uses the default file reader", () => {
  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales" })).toBe("{}");
  expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("uses the default file system reader", () => {
  expect(readLocaleFile({ file: "fr-FR.json", localesDir: "/locales" })).toBe("{}");
  expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("fr-FR.json"), "utf8");
});
