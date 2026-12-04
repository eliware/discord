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
});
