import { jest } from "@jest/globals";

const client = {};
const Client = jest.fn(() => client);
jest.unstable_mockModule("discord.js", () => ({
  Client,
  GatewayIntentBits: { Guilds: 1 },
  Partials: {},
}));
const setupClientInstance = (await import("../../../src/client/setup/instance-setup.mjs")).default;

it("creates a client with locale and shutdown state", async () => {
  const childLog = {};
  const log = { child: jest.fn(() => childLog) };
  const instance = setupClientInstance({
    clientId: "app-id",
    clientOptions: { intents: [] },
    log,
  });

  expect(Client).toHaveBeenCalledWith({ intents: [] });
  expect(instance).toEqual(
    expect.objectContaining({
      client,
      log: childLog,
      localeStore: expect.objectContaining({
        clearLocales: expect.any(Function),
        setupLocales: expect.any(Function),
      }),
      registrations: {},
      cleanup: expect.any(Function),
      setCleanupEvents: expect.any(Function),
    }),
  );
  expect(client.shutdown).toEqual(expect.any(Function));
  await instance.cleanup();
  const cleanupEvents = jest.fn();
  instance.setCleanupEvents(cleanupEvents);
});
