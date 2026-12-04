import validateRegistrationInput from "../../../../src/command/registration/input/validation.mjs";
const commandDefs = [{ name: "help" }];

describe("validateRegistrationInput", () => {
  it("returns the reason for missing registration input", () => {
    expect(validateRegistrationInput({ commandDefs })).toBe("token");
    expect(validateRegistrationInput({ token: "token", commandDefs })).toBe("clientId");
    expect(validateRegistrationInput({ clientId: "cid", token: "token", commandDefs: [] })).toBe(
      "commands",
    );
    expect(validateRegistrationInput({ clientId: "cid", token: "token", commandDefs })).toBe(
      undefined,
    );
  });
});
