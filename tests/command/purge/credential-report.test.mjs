import { jest } from "@jest/globals";
import reportPurgeCredentialFailure from "../../../src/command/purge/credential-report.mjs";

it("reports missing credentials", () => {
  const log = { error: jest.fn() };
  reportPurgeCredentialFailure({ log });
  expect(log.error).toHaveBeenCalledWith(
    "DISCORD_TOKEN and DISCORD_CLIENT_ID must be set in your environment.",
  );
});
