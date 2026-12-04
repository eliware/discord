import { jest } from "@jest/globals";
import reportRegistrationInputFailure from "../../../../src/command/registration/input/reporting.mjs";

it.each([
  ["token", "DISCORD_TOKEN is not set. Skip command setup."],
  ["clientId", "DISCORD_CLIENT_ID is not set. Skip command setup."],
  ["commands", "No commands are available to send."],
])("reports the %s validation failure", (reason, message) => {
  const log = { warn: jest.fn() };
  reportRegistrationInputFailure({ reason, log });
  expect(log.warn).toHaveBeenCalledWith(message);
});
