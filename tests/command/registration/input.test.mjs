import createRegistrationInput from "../../../src/command/registration/input.mjs";

describe("createRegistrationInput", () => {
  it("uses empty options when none are supplied", () => {
    expect(createRegistrationInput()).toEqual({ log: undefined });
  });

  it("merges options and the logger", () => {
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
