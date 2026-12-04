import { jest } from "@jest/globals";

const put = jest.fn().mockResolvedValue({});
const setToken = jest.fn().mockReturnThis();
const REST = jest.fn(() => ({ setToken, put }));
jest.unstable_mockModule("@discordjs/rest", () => ({ REST }));
const sendPurgeRequest = (await import("../../../src/command/purge/request.mjs")).default;

afterEach(() => jest.clearAllMocks());

describe("sendPurgeRequest", () => {
  const log = { info: jest.fn() };

  it("sends a global purge request", async () => {
    const resolveRoute = jest.fn(() => "/commands");
    await sendPurgeRequest({ clientId: "cid", token: "token", log, resolveRoute });
    expect(put).toHaveBeenCalledWith("/commands", { body: [] });
    expect(resolveRoute).toHaveBeenCalledWith({ clientId: "cid", guildId: undefined });
    expect(log.info).toHaveBeenCalledWith("All global application commands purged.");
  });

  it("sends a guild purge request", async () => {
    const resolveRoute = jest.fn(() => "/guild-commands");
    await sendPurgeRequest({ clientId: "cid", token: "token", guildId: "gid", log, resolveRoute });
    expect(put).toHaveBeenCalledWith("/guild-commands", { body: [] });
    expect(resolveRoute).toHaveBeenCalledWith({ clientId: "cid", guildId: "gid" });
    expect(log.info).toHaveBeenCalledWith("All application commands purged for guild gid.");
  });

  it("uses the default route resolver", async () => {
    await sendPurgeRequest({ clientId: "cid", token: "token", log });
    expect(put).toHaveBeenCalledWith(expect.any(String), { body: [] });
  });
});
