import validateCommandDefinition from "../../src/command/validation.mjs";

describe("validateCommandDefinition", () => {
  it("forwards complete definitions to the policy", () => {
    expect(validateCommandDefinition({ name: "help", description: "Help" })).toBeNull();
  });
});
