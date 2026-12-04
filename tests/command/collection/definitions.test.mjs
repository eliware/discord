import { jest } from "@jest/globals";

const validateDefinitionFilename = jest.fn(({ definition }) => definition.name);
const readCommandDefinition = jest.fn();
jest.unstable_mockModule("../../../src/command/collection/definition/filename-policy.mjs", () => ({
  default: validateDefinitionFilename,
}));
jest.unstable_mockModule("../../../src/command/collection/definition/file-reader.mjs", () => ({
  default: readCommandDefinition,
}));
const loadCommandDefinitions = (await import("../../../src/command/collection/definitions.mjs"))
  .default;

describe("loadCommandDefinitions", () => {
  const log = { error: jest.fn() };
  const commandsDir = "/commands";
  const load = (options) => Array.from(loadCommandDefinitions(options));

  afterEach(() => jest.clearAllMocks());

  it("yields validated command definitions", () => {
    const fsLib = {};
    readCommandDefinition.mockReturnValue({ name: "help", description: "Help" });
    expect(load({ files: ["help.json"], commandsDir, fsLib, log })).toEqual([
      { name: "help", definition: { name: "help", description: "Help" } },
    ]);
    expect(readCommandDefinition).toHaveBeenCalledWith({
      file: "help.json",
      commandsDir,
      fsLib,
      log,
    });
  });

  it("logs schema errors", () => {
    readCommandDefinition.mockReturnValue({ name: "bad", description: "" });
    expect(
      load({
        files: ["invalid.json"],
        commandsDir,
        fsLib: {},
        log,
      }),
    ).toEqual([]);
    expect(log.error).toHaveBeenCalledWith(
      "Invalid command definition for invalid.json: description must be 1-100 characters",
    );
  });

  it("skips an empty definition value", () => {
    readCommandDefinition.mockReturnValue(undefined);

    expect(load({ files: ["empty.json"], commandsDir, fsLib: {}, log })).toEqual([]);
    expect(log.error).not.toHaveBeenCalled();
  });

  it("logs and skips names that Discord will reject", () => {
    readCommandDefinition.mockReturnValue({ name: "bad name", description: "Help" });

    expect(load({ files: ["bad name.json"], commandsDir, fsLib: {}, log })).toEqual([]);
    expect(log.error).toHaveBeenCalledWith(
      "Invalid command definition for bad name.json: name must use 1-32 valid Discord command characters",
    );
  });

  it("skips definitions rejected by the filename validator", () => {
    validateDefinitionFilename.mockReturnValueOnce(undefined);
    readCommandDefinition.mockReturnValue({ name: "help", description: "Help" });

    expect(load({ files: ["help.json"], commandsDir, fsLib: {}, log })).toEqual([]);
  });
});
