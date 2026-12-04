import { jest } from "@jest/globals";
import setupClientLifecycle from "../../../src/client/setup/lifecycle.mjs";

it("runs event cleanup through the client shutdown method", async () => {
  const calls = [];
  const client = { destroy: jest.fn(async () => calls.push("destroy")) };
  const clearLocalesFn = jest.fn(() => calls.push("locales"));
  const cleanupEvents = jest.fn(() => calls.push("events"));
  const lifecycle = setupClientLifecycle({ client, clearLocalesFn });

  lifecycle.setCleanupEvents(cleanupEvents);
  await lifecycle.cleanup();

  expect(calls).toEqual(["events", "locales", "destroy"]);
  expect(client.shutdown).toBe(lifecycle.cleanup);
});

it("registers optional handlers with the client lifecycle", () => {
  const client = {};
  const log = {};
  const registerHandlers = jest.fn();
  const lifecycle = setupClientLifecycle({
    client,
    clearLocalesFn: jest.fn(),
    log,
    registerHandlers,
  });
  const options = { signals: true };

  lifecycle.registerOptionalHandlers(options);

  expect(registerHandlers).toHaveBeenCalledWith({
    signals: true,
    signalOptions: {},
    processHandlers: false,
    processHandlerOptions: {},
    log,
    cleanup: lifecycle.cleanup,
    registrations: lifecycle.registrations,
  });
});
