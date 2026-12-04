import { jest } from "@jest/globals";

const validateDefinitionFilename = jest.fn(({ definition }) => definition.name);
jest.unstable_mockModule("../../../src/command/collection/name-validation.mjs", () => ({
  default: validateDefinitionFilename,
}));
const loadCommandDefinitions = (await import("../../../src/command/collection/definitions.mjs"))
  .default;

describe("loadCommandDefinitions", () => {
  const log = { error: jest.fn() };
  const commandsDir = "/commands";
  const load = (options) => Array.from(loadCommandDefinitions(options));

  afterEach(() => jest.clearAllMocks());

  it("parses valid command definitions", () => {
    const fsLib = { readFileSync: jest.fn(() => '{"name":"help","description":"Help"}') };
    expect(load({ files: ["help.json"], commandsDir, fsLib, log })).toEqual([
      { name: "help", definition: { name: "help", description: "Help" } },
    ]);
  });

  it("logs schema errors", () => {
    const fsLib = { readFileSync: () => '{"name":"bad","description":""}' };
    expect(
      load({
        files: ["invalid.json"],
        commandsDir,
        fsLib,
        log,
      }),
    ).toEqual([]);
    expect(log.error).toHaveBeenCalledWith(
      "Invalid command definition for invalid.json: description must be 1-100 characters",
    );
  });

  it("logs and skips names that Discord will reject", () => {
    const fsLib = {
      readFileSync: jest.fn(() => '{"name":"bad name","description":"Help"}'),
    };

    expect(load({ files: ["bad name.json"], commandsDir, fsLib, log })).toEqual([]);
    expect(log.error).toHaveBeenCalledWith(
      "Invalid command definition for bad name.json: name must use 1-32 valid Discord command characters",
    );
  });

  it("skips definitions rejected by the filename validator", () => {
    validateDefinitionFilename.mockReturnValueOnce(undefined);
    const fsLib = { readFileSync: () => '{"name":"help","description":"Help"}' };

    expect(load({ files: ["help.json"], commandsDir, fsLib, log })).toEqual([]);
  });

  it("logs file read and JSON parse errors", () => {
    const fsLib = {
      readFileSync: (file) => {
        if (file.endsWith("read.json")) throw new Error("read failed");
        return "{";
      },
    };
    expect(load({ files: ["read.json", "parse.json"], commandsDir, fsLib, log })).toEqual([]);
    expect(log.error).toHaveBeenCalledWith(
      "Failed to load command definition for read.json:",
      expect.any(Error),
    );
    expect(log.error).toHaveBeenCalledWith(
      "Failed to load command definition for parse.json:",
      expect.any(Error),
    );
  });
});
