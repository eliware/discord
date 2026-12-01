import { jest } from "@jest/globals";
import validateRegistrationInput from "../../../src/command/registration/input-validation.mjs";
import { withEnvironment } from "../../../test-fixtures/environment.mjs";
import { withSilentDefaultLog } from "../../../test-fixtures/test-support.mjs";

const log = { warn: jest.fn() };
const commandDefs = [{ name: "help" }];

afterEach(() => jest.clearAllMocks());

describe("validateRegistrationInput", () => {
  it("returns credentials and command definitions", () => {
    expect(
      validateRegistrationInput({ clientId: "cid", token: "token", commandDefs, log }),
    ).toEqual({
      clientId: "cid",
      token: "token",
      commandDefs,
    });
  });

  it("reports missing credentials or command definitions", () => {
    expect(validateRegistrationInput({ clientId: "cid", commandDefs, log })).toBeUndefined();
    expect(validateRegistrationInput({ token: "token", commandDefs, log })).toBeUndefined();
    expect(
      validateRegistrationInput({ clientId: "cid", token: "token", commandDefs: [], log }),
    ).toBeUndefined();
    expect(log.warn).toHaveBeenCalledTimes(3);
  });

  it("uses environment credentials when options omit them", async () => {
    await withEnvironment(
      { DISCORD_CLIENT_ID: "env-cid", DISCORD_TOKEN: "env-token" },
      async () => {
        expect(validateRegistrationInput({ commandDefs, log })).toEqual({
          clientId: "env-cid",
          token: "env-token",
          commandDefs,
        });
      },
    );
  });

  it("handles absent options and environment credentials", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: undefined, DISCORD_TOKEN: undefined }, async () => {
      await withSilentDefaultLog(async () => {
        expect(validateRegistrationInput()).toBeUndefined();
      });
    });
  });
});
