import createRegistrationInput from "../../../src/command/registration/input.mjs";

describe("createRegistrationInput", () => {
  it("adds resolved credentials and the logger", () => {
    const log = {};
    expect(
      createRegistrationInput({ clientId: "client-id", token: "token", commandDefs: [] }, log),
    ).toEqual({
      clientId: "client-id",
      token: "token",
      commandDefs: [],
      log,
    });
  });
});
