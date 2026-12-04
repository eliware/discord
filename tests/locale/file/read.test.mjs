import { jest } from "@jest/globals";
import readLocaleFile from "../../../src/locale/file/read.mjs";

it("passes the file request to the content reader", () => {
  const fsLib = {};
  const readFile = jest.fn(() => "{}");

  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib, readFile })).toBe(
    "{}",
  );
  expect(readFile).toHaveBeenCalledWith({ file: "en-US.json", localesDir: "/locales", fsLib });
});

it("uses the default content reader", () => {
  const fsLib = { readFileSync: jest.fn(() => "{}") };

  expect(readLocaleFile({ file: "en-US.json", localesDir: "/locales", fsLib })).toBe("{}");
  expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("en-US.json"), "utf8");
});

it("reports a failure from the content reader", () => {
  const error = new Error("read failed");
  const log = { error: jest.fn() };

  expect(
    readLocaleFile({
      file: "fr-FR.json",
      localesDir: "/locales",
      log,
      readFile: () => {
        throw error;
      },
    }),
  ).toBeUndefined();
  expect(log.error).toHaveBeenCalledWith("Failed to load or parse locale file fr-FR.json:", error);
});
