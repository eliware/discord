import { jest } from "@jest/globals";
import readCommandDirectory from "../../../src/command/discovery/directory.mjs";

it("checks the directory before reading entries", () => {
  const fsLib = { existsSync: jest.fn(() => true), readdirSync: jest.fn(() => ["help.json"]) };

  expect(
    readCommandDirectory({ commandsDir: "/commands", fsLib, log: { warn: jest.fn() } }),
  ).toEqual(["help.json"]);
  expect(fsLib.existsSync).toHaveBeenCalledWith("/commands");
  expect(fsLib.readdirSync).toHaveBeenCalledWith("/commands");
});

it("warns and skips a missing directory", () => {
  const log = { warn: jest.fn() };
  const fsLib = { existsSync: jest.fn(() => false), readdirSync: jest.fn() };

  expect(readCommandDirectory({ commandsDir: "/commands", fsLib, log })).toEqual([]);
  expect(log.warn).toHaveBeenCalledWith("Commands directory does not exist: /commands");
  expect(fsLib.readdirSync).not.toHaveBeenCalled();
});

it("returns no entries for an empty directory", () => {
  const fsLib = { existsSync: jest.fn(() => true), readdirSync: jest.fn(() => []) };

  expect(
    readCommandDirectory({ commandsDir: "/commands", fsLib, log: { warn: jest.fn() } }),
  ).toEqual([]);
});

it("warns and returns no entries when the directory cannot be read", () => {
  const log = { warn: jest.fn() };
  const fsLib = {
    readdirSync: jest.fn(() => {
      throw new Error("read failed");
    }),
  };

  expect(readCommandDirectory({ commandsDir: "/commands", fsLib, log })).toEqual([]);
  expect(log.warn).toHaveBeenCalledWith("Commands directory missing or unreadable: /commands");
});
