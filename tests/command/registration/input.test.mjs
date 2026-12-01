import createRegistrationInput from "../../../src/command/registration/input.mjs";
import { withEnvironment } from "../../../test-fixtures/environment.mjs";

describe("createRegistrationInput", () => {
  it("adds resolved credentials and the logger", () => {
    const log = {};
    expect(
      createRegistrationInput({ clientId: undefined, token: undefined, commandDefs: [] }, log),
    ).toEqual({
      clientId: process.env.DISCORD_CLIENT_ID,
      token: process.env.DISCORD_TOKEN,
      commandDefs: [],
      log,
    });
  });

  it("uses environment values when options omit credentials", () => {
    return withEnvironment(
      { DISCORD_CLIENT_ID: "env-client", DISCORD_TOKEN: "env-token" },
      async () => {
        expect(createRegistrationInput()).toEqual({
          clientId: "env-client",
          token: "env-token",
          log: undefined,
        });
      },
    );
  });
});
