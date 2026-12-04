import validateCommandSetupResult from "../../../src/initialize/validation/commands.mjs";

it("returns definitions from a valid command setup result", () => {
  const commandDefs = [{ name: "help" }];
  expect(validateCommandSetupResult({ commandDefs, commandHandlers: {} })).toBe(commandDefs);
});

it("returns an empty list when definitions are omitted", () => {
  expect(validateCommandSetupResult({ commandHandlers: {} })).toEqual([]);
});

it("rejects invalid command setup results", () => {
  expect(() => validateCommandSetupResult({ commandDefs: "bad", commandHandlers: {} })).toThrow(
    "setupCommandsFn must return { commandDefs, commandHandlers }.",
  );
});
