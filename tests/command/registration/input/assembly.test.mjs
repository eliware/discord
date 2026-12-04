import { withEnvironment } from "../../../../test-fixtures/environment.mjs";
import assembleRegistrationInput from "../../../../src/command/registration/input/assembly.mjs";

it("keeps explicit credentials when it assembles input", () => {
  expect(
    assembleRegistrationInput({
      options: { clientId: "app-id", token: "app-token", commandDefs: [] },
      log: {},
    }),
  ).toEqual({ clientId: "app-id", token: "app-token", commandDefs: [], log: {} });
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
