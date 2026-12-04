import validateCommandDefinition from "../../src/command/validation.mjs";

describe("validateCommandDefinition", () => {
  it("rejects callable input through the public validator", () => {
    expect(validateCommandDefinition(() => {})).toBe("definition must be an object");
  });
});
