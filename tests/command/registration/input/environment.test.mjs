import resolveRegistrationEnvironment from "../../../../src/command/registration/input/environment.mjs";

it("uses process environment when options are omitted", () => {
  expect(resolveRegistrationEnvironment()).toEqual({
    clientId: process.env.DISCORD_CLIENT_ID,
    token: process.env.DISCORD_TOKEN,
  });
});

it("resolves environment credentials for registration input", () => {
  expect(resolveRegistrationEnvironment({ clientId: "app-id", token: "app-token" })).toEqual({
    clientId: "app-id",
    token: "app-token",
  });
});
