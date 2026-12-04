import { jest } from "@jest/globals";

const put = jest.fn().mockResolvedValue({});
const createClient = jest.fn(() => ({ put }));
jest.unstable_mockModule("../../../src/command/purge/client.mjs", () => ({
  default: createClient,
}));
const sendPurgeRequest = (await import("../../../src/command/purge/request.mjs")).default;

afterEach(() => jest.clearAllMocks());

describe("sendPurgeRequest", () => {
  const log = { info: jest.fn() };

  it("sends a global purge request", async () => {
    const resolveRoute = jest.fn(() => "/commands");
    await sendPurgeRequest({ clientId: "cid", token: "token", log, resolveRoute });
    expect(createClient).toHaveBeenCalledWith({ token: "token" });
    expect(put).toHaveBeenCalledWith("/commands", { body: [] });
    expect(resolveRoute).toHaveBeenCalledWith({ clientId: "cid", guildId: undefined });
  });

  it("sends a guild purge request", async () => {
    const resolveRoute = jest.fn(() => "/guild-commands");
    await sendPurgeRequest({ clientId: "cid", token: "token", guildId: "gid", log, resolveRoute });
    expect(put).toHaveBeenCalledWith("/guild-commands", { body: [] });
    expect(resolveRoute).toHaveBeenCalledWith({ clientId: "cid", guildId: "gid" });
  });

  it("uses the default route resolver", async () => {
    await sendPurgeRequest({ clientId: "cid", token: "token", log });
    expect(put).toHaveBeenCalledWith(expect.any(String), { body: [] });
  });
});
