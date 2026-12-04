import coordinateClientSetup from "../../../src/client/setup/coordinator.mjs";
import { withEnvironment } from "../../../test-fixtures/environment.mjs";

it("resolves client configuration", () => {
  expect(
    coordinateClientSetup({
      clientId: "client-id",
      token: "token",
      context: { app: true },
      clientOptions: { allowedMentions: { parse: [] } },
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

it("uses environment credentials when options are omitted", async () => {
  await withEnvironment({ DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }, async () => {
    expect(coordinateClientSetup()).toEqual(
      expect.objectContaining({ clientId: "env-id", token: "env-token" }),
    );
  });
});
