import prepareClientSetup from "../../../src/client/setup/prepare.mjs";

it("combines paths with client configuration", () => {
  expect(
    prepareClientSetup({
      clientId: "client-id",
      token: "token",
      context: { app: true },
      clientOptions: { allowedMentions: { parse: [] } },
      rootDir: "/app",
    }),
  ).toEqual(
    expect.objectContaining({
      clientId: "client-id",
      token: "token",
      context: { app: true },
      clientOptions: expect.objectContaining({ allowedMentions: { parse: [] } }),
    }),
  );
});

it("returns null when Discord is disabled", () => {
  expect(prepareClientSetup({ enabled: false })).toBeNull();
});

it("uses default options before it validates credentials", () => {
  expect(() => prepareClientSetup()).toThrow("DISCORD_CLIENT_ID is not set");
});
