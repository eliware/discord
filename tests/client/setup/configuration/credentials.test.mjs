import resolveClientSetupCredentials from "../../../../src/client/setup/configuration/credentials.mjs";

it("resolves credentials for client setup", () => {
  expect(resolveClientSetupCredentials({ clientId: "app-id", token: "token" })).toEqual({
    clientId: "app-id",
    token: "token",
  });
});
