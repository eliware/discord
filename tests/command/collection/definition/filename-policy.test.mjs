import { jest } from "@jest/globals";
import validateDefinitionFilename from "../../../../src/command/collection/definition/filename-policy.mjs";

it("accepts a definition whose name matches its file", () => {
  expect(
    validateDefinitionFilename({
      file: "help.json",
      definition: { name: "help" },
      log: { error: jest.fn() },
    }),
  ).toBe("help");
});

it("reports a definition name that does not match its file", () => {
  const log = { error: jest.fn() };
  expect(
    validateDefinitionFilename({ file: "help.json", definition: { name: "other" }, log }),
  ).toBeUndefined();
  expect(log.error).toHaveBeenCalledWith(
    "Invalid command definition for help.json: name must match file name",
  );
});
