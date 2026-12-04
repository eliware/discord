import { jest } from "@jest/globals";
import prepareValidatedRegistrationInput from "../../../../src/command/registration/input/prepare.mjs";
import { withEnvironment } from "../../../../test-fixtures/environment.mjs";

const commandDefs = [{ name: "help", description: "Help" }];
const log = { warn: jest.fn() };

describe("prepareValidatedRegistrationInput", () => {
  it("resolves environment credentials", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
      expect(prepareValidatedRegistrationInput({ options: { commandDefs }, log })).toEqual({
        clientId: "env-id",
        token: "env-token",
        commandDefs,
      });
    });
  });

  it("uses explicit credentials instead of environment values", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
      expect(
        prepareValidatedRegistrationInput({
          options: { clientId: "app-id", token: "app-token", commandDefs },
          log,
        }),
      ).toEqual({ clientId: "app-id", token: "app-token", commandDefs });
    });
  });
});
