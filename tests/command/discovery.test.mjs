import { jest } from "@jest/globals";
import discoverCommandFiles from "../../src/command/discovery.mjs";

describe("discoverCommandFiles", () => {
  it("keeps JSON files from the command directory", () => {
    const fsLib = {
      existsSync: jest.fn(() => true),
      readdirSync: jest.fn(() => ["help.json", "readme.txt"]),
    };
    const log = { warn: jest.fn() };

    expect(discoverCommandFiles({ commandsDir: "/commands", fsLib, log })).toEqual(["help.json"]);
    expect(fsLib.readdirSync).toHaveBeenCalledTimes(1);
  });
});
