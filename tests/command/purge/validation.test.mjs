import { jest } from "@jest/globals";
import validatePurgeCredentials from "../../../src/command/purge/validation.mjs";

it("accepts a client ID and token", () => {
  expect(() =>
    validatePurgeCredentials({ clientId: "client", token: "token", log: { error: jest.fn() } }),
  ).not.toThrow();
});

it("logs and rejects when credentials are missing", () => {
  const log = { error: jest.fn() };

  expect(() => validatePurgeCredentials({ clientId: null, token: null, log })).toThrow(
    "Missing credentials",
  );
  expect(log.error).toHaveBeenCalledWith(
    "DISCORD_TOKEN and DISCORD_CLIENT_ID must be set in your environment.",
  );
});
