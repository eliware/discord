import prepareRegistrationInput from "../../../../src/command/registration/input/preparation.mjs";
import { withEnvironment } from "../../../../test-fixtures/environment.mjs";
import { withSilentDefaultLog } from "../../../../test-fixtures/test-support.mjs";

describe("prepareRegistrationInput", () => {
  it("validates an assembled registration input", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: undefined, DISCORD_TOKEN: undefined }, async () => {
      expect(
        prepareRegistrationInput({
          clientId: "app-id",
          token: "app-token",
          commandDefs: [{ name: "help", description: "Help" }],
        }),
      ).toEqual({
        clientId: "app-id",
        token: "app-token",
        commandDefs: [{ name: "help", description: "Help" }],
      });
    });
  });

  it("uses credentials from the environment", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
      expect(
        prepareRegistrationInput({ commandDefs: [{ name: "help", description: "Help" }] }),
      ).toEqual({
        clientId: "env-id",
        token: "env-token",
        commandDefs: [{ name: "help", description: "Help" }],
      });
    });
  });

  it("uses default options when no arguments are supplied", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
      await withSilentDefaultLog(() => {
        expect(prepareRegistrationInput()).toBeUndefined();
      });
    });
  });
});
