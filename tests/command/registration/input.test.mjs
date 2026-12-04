import createRegistrationInput from "../../../src/command/registration/input.mjs";
import assembleRegistrationInput from "../../../src/command/registration/input/assembly.mjs";
import { withEnvironment } from "../../../test-fixtures/environment.mjs";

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

  it("assembles caller input with environment credentials", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
      expect(assembleRegistrationInput({ options: { commandDefs: [] }, log: {} })).toEqual({
        clientId: "env-id",
        token: "env-token",
        commandDefs: [],
        log: {},
      });
    });
  });
});
