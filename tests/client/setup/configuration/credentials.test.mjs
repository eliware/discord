import resolveClientSetupCredentials from "../../../../src/client/setup/configuration/credentials.mjs";

it("resolves credentials for client setup", () => {
  expect(resolveClientSetupCredentials({ clientId: "app-id", token: "token" })).toEqual({
    clientId: "app-id",
    token: "token",
  });
});

it("resolves credentials from the environment", () => {
  expect(
    resolveClientSetupCredentials({}, { DISCORD_CLIENT_ID: "env-id", DISCORD_TOKEN: "env-token" }),
  ).toEqual({ clientId: "env-id", token: "env-token" });
});

it("rejects missing credentials", () => {
  expect(() => resolveClientSetupCredentials({}, {})).toThrow(
    "DISCORD_CLIENT_ID is not set. Please check your .env file.",
  );
  expect(() => resolveClientSetupCredentials({ clientId: "app-id" }, {})).toThrow(
    "DISCORD_TOKEN is not set. Please check your .env file.",
  );
});
