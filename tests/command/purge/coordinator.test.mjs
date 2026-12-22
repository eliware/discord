import { jest } from "@jest/globals";
import { withSilentDefaultLog } from "../../../test-fixtures/test-support.mjs";
import { withEnvironment } from "../../../test-fixtures/environment.mjs";

const sendPurgeRequest = jest.fn();
jest.unstable_mockModule("../../../src/command/purge/request.mjs", () => ({
  default: sendPurgeRequest,
}));
const runPurgeCoordinator = (await import("../../../src/command/purge/coordinator.mjs")).default;

afterEach(() => {
  jest.clearAllMocks();
});

it("sends a purge request when credentials are present", async () => {
  const log = { error: jest.fn(), info: jest.fn() };
  sendPurgeRequest.mockResolvedValue(undefined);

  await runPurgeCoordinator({ clientId: "app-id", token: "token", guildId: "guild-id", log });

  expect(sendPurgeRequest).toHaveBeenCalledWith({
    clientId: "app-id",
    token: "token",
    guildId: "guild-id",
  });
  expect(log.info).toHaveBeenCalledWith("All application commands purged for guild guild-id.");
});

it("uses default options and environment credentials", async () => {
  await withEnvironment({ DISCORD_CLIENT_ID: "app-id", DISCORD_TOKEN: "token" }, async () => {
    await withSilentDefaultLog(() => runPurgeCoordinator());
  });
  expect(sendPurgeRequest).toHaveBeenCalledWith({
    clientId: "app-id",
    token: "token",
    guildId: null,
  });
});

it("reports missing credentials without sending a request", async () => {
  await withEnvironment({ DISCORD_CLIENT_ID: "", DISCORD_TOKEN: "" }, async () => {
    const log = { error: jest.fn(), info: jest.fn() };
    await expect(runPurgeCoordinator({ log })).rejects.toThrow("Missing credentials");
    expect(log.error).toHaveBeenCalledWith(
      "DISCORD_TOKEN and DISCORD_CLIENT_ID must be set in your environment.",
    );
    expect(sendPurgeRequest).not.toHaveBeenCalled();
  });
});
