import { jest } from "@jest/globals";

const client = { shutdown: undefined };
const Client = jest.fn(() => client);
jest.unstable_mockModule("discord.js", () => ({
  Client,
  GatewayIntentBits: { Guilds: 1 },
  Partials: {},
}));
const setupDiscordClient = (await import("../../src/client/setup.mjs")).default;

afterEach(() => {
  jest.clearAllMocks();
  client.shutdown = undefined;
});

it("skips client construction when Discord is disabled", () => {
  expect(setupDiscordClient({ enabled: false })).toBeNull();
  expect(Client).not.toHaveBeenCalled();
});

it("validates credentials before it creates the client", () => {
  expect(() => setupDiscordClient()).toThrow("DISCORD_CLIENT_ID is not set");
  expect(Client).not.toHaveBeenCalled();
});

it("resolves options and prepares the client for startup", () => {
  const childLog = {};
  const log = { child: jest.fn(() => childLog) };
  const setup = setupDiscordClient({
    clientId: "client-id",
    token: "secret",
    rootDir: "/app",
    log,
  });

  expect(setup).toEqual(
    expect.objectContaining({
      client,
      clientId: "client-id",
      token: "secret",
      localesDir: expect.stringContaining("locales"),
      commandsDir: expect.stringContaining("commands"),
      eventsDir: expect.stringContaining("events"),
      log: childLog,
      cleanup: expect.any(Function),
      setCleanupEvents: expect.any(Function),
    }),
  );
  expect(log.child).toHaveBeenCalledWith({ component: "discord", clientId: "client-id" });
  expect(Client).toHaveBeenCalledTimes(1);
  expect(client.shutdown).toEqual(expect.any(Function));
});
