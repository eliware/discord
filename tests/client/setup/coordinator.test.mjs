import coordinateClientSetup from "../../../src/client/setup/coordinator.mjs";

it("combines paths with client configuration", () => {
  expect(
    coordinateClientSetup({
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
  expect(coordinateClientSetup({ enabled: false })).toBeNull();
});

it("uses default options before it validates credentials", () => {
  expect(() => coordinateClientSetup()).toThrow("DISCORD_CLIENT_ID is not set");
});
