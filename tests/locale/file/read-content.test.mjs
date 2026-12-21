import { jest } from "@jest/globals";

const readFileSync = jest.fn(() => "{}");
jest.unstable_mockModule("../../../src/locale/file-system.mjs", () => ({
  default: { readFileSync },
}));
const readLocaleFileContent = (await import("../../../src/locale/file/read-content.mjs")).default;

it("reads a file from the locale directory", () => {
  const fsLib = { readFileSync: jest.fn(() => "{}") };

  expect(readLocaleFileContent({ file: "en-US.json", localesDir: "/locales", fsLib })).toBe("{}");
  expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("uses the default filesystem reader", () => {
  expect(readLocaleFileContent({ file: "en-US.json", localesDir: "/locales" })).toBe("{}");
  expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});
