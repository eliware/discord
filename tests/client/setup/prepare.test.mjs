import prepareClientSetup from "../../../src/client/setup/prepare.mjs";

it("resolves paths and client configuration", () => {
  expect(prepareClientSetup({ clientId: "client-id", token: "token", rootDir: "/app" })).toEqual(
    expect.objectContaining({
      clientId: "client-id",
      token: "token",
      commandsDir: expect.stringContaining("commands"),
      eventsDir: expect.stringContaining("events"),
      localesDir: expect.stringContaining("locales"),
    }),
  );
});

it("returns null when Discord is disabled", () => {
  expect(prepareClientSetup({ enabled: false })).toBeNull();
});

it("uses default options before it validates credentials", () => {
  expect(() => prepareClientSetup()).toThrow("DISCORD_CLIENT_ID is not set");
});
