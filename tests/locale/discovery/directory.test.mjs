import { jest } from "@jest/globals";
import discoverLocaleDirectory from "../../../src/locale/discovery/directory.mjs";

it("reads entries when the locale directory exists", () => {
  const readDirectory = jest.fn(() => ["en-US.json"]);
  const fsLib = { existsSync: jest.fn(() => true) };

  expect(discoverLocaleDirectory({ localesDir: "/locales", fsLib, readDirectory })).toEqual([
    "en-US.json",
  ]);
  expect(readDirectory).toHaveBeenCalledWith({ localesDir: "/locales", fsLib });
});

it("returns no entries when the locale directory does not exist", () => {
  const readDirectory = jest.fn();
  const fsLib = { existsSync: jest.fn(() => false) };

  expect(discoverLocaleDirectory({ localesDir: "/locales", fsLib, readDirectory })).toEqual([]);
  expect(readDirectory).not.toHaveBeenCalled();
});

it("returns no entries when the directory read fails", () => {
  const readDirectory = jest.fn(() => {
    throw new Error("read failed");
  });

  expect(discoverLocaleDirectory({ localesDir: "/locales", readDirectory })).toEqual([]);
});

it("uses the default directory reader", () => {
  expect(discoverLocaleDirectory({ localesDir: "/missing" })).toEqual([]);
});
