import { jest } from "@jest/globals";
import prepareRegistrationInput from "../../../../src/command/registration/input/preparation.mjs";
import { withEnvironment } from "../../../../test-fixtures/environment.mjs";
import { withSilentDefaultLog } from "../../../../test-fixtures/test-support.mjs";

describe("prepareRegistrationInput", () => {
  it("resolves environment credentials and validates the command input", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
      expect(
        prepareRegistrationInput({ commandDefs: [{ name: "help", description: "Help" }] }, {}),
      ).toEqual({
        clientId: "env-id",
        token: "env-token",
        commandDefs: [{ name: "help", description: "Help" }],
      });
    });
  });

  it("returns null when credentials are missing", async () => {
    const log = { warn: jest.fn() };
    await withEnvironment({ DISCORD_CLIENT_ID: undefined, DISCORD_TOKEN: undefined }, async () => {
      expect(prepareRegistrationInput({}, log)).toBeUndefined();
    });
    expect(log.warn).toHaveBeenCalled();
  });

  it("uses defaults when no arguments are supplied", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: undefined, DISCORD_TOKEN: undefined }, async () => {
      await withSilentDefaultLog(async () => {
        expect(prepareRegistrationInput()).toBeUndefined();
      });
    });
  });
});
