import { jest } from "@jest/globals";
import discoverCommandFiles from "../../src/command/discovery.mjs";

describe("discoverCommandFiles", () => {
  const commandsDir = "/commands";
  const log = { warn: jest.fn() };

  afterEach(() => jest.clearAllMocks());

  it("filters discovered names to JSON files", () => {
    const fsLib = {
      existsSync: jest.fn(() => true),
      readdirSync: jest.fn(() => ["help.json", "readme.txt"]),
    };
    expect(discoverCommandFiles({ commandsDir, fsLib, log })).toEqual(["help.json"]);
    expect(fsLib.readdirSync).toHaveBeenCalledWith(commandsDir);
  });

  it("reads entries when no existence check is available", () => {
    const fsLib = { readdirSync: jest.fn(() => ["help.json"]) };
    expect(discoverCommandFiles({ commandsDir, fsLib, log })).toEqual(["help.json"]);
  });

  it("warns when the directory does not exist", () => {
    const fsLib = { existsSync: jest.fn(() => false), readdirSync: jest.fn() };
    expect(discoverCommandFiles({ commandsDir, fsLib, log })).toEqual([]);
    expect(log.warn).toHaveBeenCalledWith(`Commands directory does not exist: ${commandsDir}`);
    expect(fsLib.readdirSync).not.toHaveBeenCalled();
  });

  it("warns when the directory cannot be read", () => {
    const fsLib = {
      readdirSync: jest.fn(() => {
        throw new Error("read failed");
      }),
    };
    expect(discoverCommandFiles({ commandsDir, fsLib, log })).toEqual([]);
    expect(log.warn).toHaveBeenCalledWith(
      `Commands directory missing or unreadable: ${commandsDir}`,
    );
  });
});
