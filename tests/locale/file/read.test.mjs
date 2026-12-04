import { jest } from "@jest/globals";

const readLocaleFile = (await import("../../../src/locale/file/read.mjs")).default;

it("reads a locale file from its directory", () => {
  const fsLib = { readFileSync: jest.fn(() => "{}") };
  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib })).toBe("{}");
  expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});
