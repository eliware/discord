import createRegistrationInput from "../../../src/command/registration/input.mjs";
import { withEnvironment } from "../../../test-fixtures/environment.mjs";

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

  it("uses environment credentials when options omit them", async () => {
    await withEnvironment(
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
