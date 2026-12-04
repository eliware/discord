import { jest } from "@jest/globals";
import readCommandDefinition from "../../../../src/command/collection/definition/file-reader.mjs";

it("reads and parses a command definition", () => {
  const fsLib = { readFileSync: jest.fn(() => '{"name":"help"}') };

  expect(readCommandDefinition({ file: "help.json", commandsDir: "/commands", fsLib })).toEqual({
    name: "help",
  });
  expect(fsLib.readFileSync).toHaveBeenCalledWith(expect.stringContaining("help.json"), "utf8");
});

it.each([
  [
    "read",
    () => {
      throw new Error("read failed");
    },
    "Failed to load command definition for help.json:",
  ],
  ["parse", () => "{", "Failed to load command definition for help.json:"],
])("reports a command definition %s failure", (_kind, readFileSync, message) => {
  const log = { error: jest.fn() };

  expect(
    readCommandDefinition({
      file: "help.json",
      commandsDir: "/commands",
      fsLib: { readFileSync },
      log,
    }),
  ).toBeUndefined();
  expect(log.error).toHaveBeenCalledWith(message, expect.any(Error));
});
