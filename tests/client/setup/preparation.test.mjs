import prepareClientSetup from "../../../src/client/setup/preparation.mjs";
import { withEnvironment } from "../../../test-fixtures/environment.mjs";

it("combines configuration and resolved paths", () => {
  expect(prepareClientSetup({ clientId: "app-id", token: "token", rootDir: "/app" })).toEqual(
    expect.objectContaining({
      clientId: "app-id",
      token: "token",
      localesDir: expect.stringContaining("locales"),
      commandsDir: expect.stringContaining("commands"),
      eventsDir: expect.stringContaining("events"),
    }),
  );
});

it("skips path preparation when Discord is disabled", () => {
  expect(prepareClientSetup({ enabled: false })).toBeNull();
});

it("uses environment credentials when options are omitted", async () => {
  await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
    expect(prepareClientSetup()).toEqual(
      expect.objectContaining({ clientId: "env-id", token: "env-token" }),
    );
  });
});

it("rejects reserved context fields during setup preparation", () => {
  expect(() =>
    prepareClientSetup({
      clientId: "app-id",
      token: "token",
      context: { client: {} },
    }),
  ).toThrow("context cannot define reserved key: client");
});
