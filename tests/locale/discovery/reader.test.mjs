import { jest } from "@jest/globals";
import readLocaleDirectoryWithPolicy from "../../../src/locale/discovery/reader.mjs";

it("reads entries through the supplied reader", () => {
  const readDirectory = jest.fn(() => ["en-US.json"]);
  expect(readLocaleDirectoryWithPolicy({ localesDir: "/locales", readDirectory })).toEqual([
    "en-US.json",
  ]);
  expect(readDirectory).toHaveBeenCalledWith({ localesDir: "/locales", fsLib: undefined });
});

it("returns no entries when reading fails", () => {
  const readDirectory = jest.fn(() => {
    throw new Error("read failed");
  });
  expect(readLocaleDirectoryWithPolicy({ localesDir: "/locales", readDirectory })).toEqual([]);
});

it("uses the default directory reader", () => {
  const fsLib = { readdirSync: jest.fn(() => ["en-US.json"]) };
  expect(readLocaleDirectoryWithPolicy({ localesDir: "/locales", fsLib })).toEqual(["en-US.json"]);
  expect(fsLib.readdirSync).toHaveBeenCalledWith("/locales");
});
