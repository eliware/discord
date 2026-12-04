import { jest } from "@jest/globals";

const readFileSync = jest.fn(() => "{}");
jest.unstable_mockModule("fs", () => ({ readFileSync }));
const readLocaleFile = (await import("../../../src/locale/file/read.mjs")).default;

it("reads a locale file from its directory", () => {
  const fsLib = { readFileSync: jest.fn(() => "{}") };
  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib })).toBe("{}");
  expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("reads locale files with the default file reader", () => {
  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales" })).toBe("{}");
  expect(readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("reports file read failures", () => {
  const error = new Error("read failed");
  const log = { error: jest.fn() };

  expect(
    readLocaleFile({
      file: "fr-FR.json",
      localesDir: "/locales",
      fsLib: {
        readFileSync: () => {
          throw error;
        },
      },
      log,
    }),
  ).toBeUndefined();
  expect(log.error).toHaveBeenCalledWith("Failed to load or parse locale file fr-FR.json:", error);
});
