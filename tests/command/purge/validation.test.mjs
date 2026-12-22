import validatePurgeCredentials from "../../../src/command/purge/validation.mjs";

it("accepts a client ID and token", () => {
  expect(() => validatePurgeCredentials({ clientId: "client", token: "token" })).not.toThrow();
});

it("rejects missing credentials", () => {
  expect(() => validatePurgeCredentials({ clientId: null, token: null })).toThrow(
    "Missing credentials",
  );
});
