import resolveClientSetupConfiguration from "../../../src/client/setup/configuration.mjs";

it("uses default options before it validates credentials", () => {
  expect(() => resolveClientSetupConfiguration()).toThrow("DISCORD_CLIENT_ID is not set");
});

it("resolves paths, credentials, context, and client options", () => {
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
      localesDir: expect.stringContaining("locales"),
      commandsDir: expect.stringContaining("commands"),
      eventsDir: expect.stringContaining("events"),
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
