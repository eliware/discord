import { jest } from "@jest/globals";
import readCommandDirectoryEntries from "../../../src/command/discovery/directory-reader.mjs";

it("reads entries from the command folder", () => {
  const readdirSync = jest.fn(() => ["help.json"]);

  expect(readCommandDirectoryEntries({ commandsDir: "/commands", fsLib: { readdirSync } })).toEqual(
    ["help.json"],
  );
  expect(readdirSync).toHaveBeenCalledWith("/commands");
});

it("lets read failures reach the directory policy", () => {
  const fsLib = {
    readdirSync: () => {
      throw new Error("read failed");
    },
  };

  expect(() => readCommandDirectoryEntries({ commandsDir: "/commands", fsLib })).toThrow(
    "read failed",
  );
});
