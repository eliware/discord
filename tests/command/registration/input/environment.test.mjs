import resolveRegistrationConfig from "../../../../src/command/registration/input/environment.mjs";
import { withEnvironment } from "../../../../test-fixtures/environment.mjs";
import assembleRegistrationInput from "../../../../src/command/registration/input/assembly.mjs";

describe("resolveRegistrationConfig", () => {
  it("uses process environment when called without arguments", async () => {
    await withEnvironment(
      { DISCORD_CLIENT_ID: "process-id", DISCORD_TOKEN: "process-token" },
      async () => {
        expect(resolveRegistrationConfig()).toEqual({
          clientId: "process-id",
          token: "process-token",
        });
      },
    );
  });

  it("uses environment credentials when options are undefined", () => {
    expect(
      resolveRegistrationConfig({}, { DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }),
    ).toEqual({ clientId: "env-id", token: "env-token" });
  });

  it("assembles command input with environment credentials", async () => {
    await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
      expect(assembleRegistrationInput({ options: { commandDefs: [] }, log: {} })).toEqual({
        clientId: "env-id",
        token: "env-token",
        commandDefs: [],
        log: {},
      });
    });
  });

  it("uses explicit values instead of environment credentials", () => {
    expect(
      resolveRegistrationConfig(
        { clientId: "option-id", token: "option-token" },
        { DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" },
      ),
    ).toEqual({ clientId: "option-id", token: "option-token" });
  });

  it("keeps explicit null values", () => {
    expect(
      resolveRegistrationConfig(
        { clientId: null, token: null },
        { DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" },
      ),
    ).toEqual({ clientId: null, token: null });
  });
});
