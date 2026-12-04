import resolveClientSetupConfiguration from "../../../src/client/setup/configuration.mjs";
import { withEnvironment } from "../../../test-fixtures/environment.mjs";

it("uses environment credentials when configuration options are omitted", async () => {
  await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
    expect(resolveClientSetupConfiguration()).toEqual(
      expect.objectContaining({ clientId: "env-id", token: "env-token" }),
    );
  });
});

it("resolves credentials, context, and client options", () => {
  expect(
    resolveClientSetupConfiguration({
      rootDir: "/app",
      clientId: "app-id",
      token: "test-token",
      context: { app: true },
      clientOptions: { allowedMentions: { parse: [] } },
    }),
  ).toEqual(
    expect.objectContaining({
      clientId: "app-id",
      token: "test-token",
      context: { app: true },
      clientOptions: expect.objectContaining({ allowedMentions: { parse: [] } }),
    }),
  );
});

it("skips validation when Discord is disabled", () => {
  expect(resolveClientSetupConfiguration({ enabled: false })).toBeNull();
});

it("rejects reserved context fields", () => {
  expect(() =>
    resolveClientSetupConfiguration({
      clientId: "app-id",
      token: "test-token",
      context: { client: {} },
    }),
  ).toThrow("context cannot define reserved key: client");
});
