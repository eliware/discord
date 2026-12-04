import { jest } from "@jest/globals";

const setupClientInstance = (await import("../../../src/client/setup/instance-setup.mjs")).default;

it("sets up locale and shutdown state for a client", () => {
  const client = {};
  const childLog = {};
  const log = { child: jest.fn(() => childLog) };
  const instance = setupClientInstance({
    client,
    clientId: "app-id",
    log,
  });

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
});
