import { jest } from "@jest/globals";
import reportPurgeSuccess from "../../../src/command/purge/success-reporting.mjs";

it("reports a successful global purge", () => {
  const log = { info: jest.fn() };
  reportPurgeSuccess({ log });
  expect(log.info).toHaveBeenCalledWith("All global application commands purged.");
});

it("reports a successful guild purge", () => {
  const log = { info: jest.fn() };
  reportPurgeSuccess({ guildId: "guild-id", log });
  expect(log.info).toHaveBeenCalledWith("All application commands purged for guild guild-id.");
});
