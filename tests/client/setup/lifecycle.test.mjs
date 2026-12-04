import { jest } from "@jest/globals";
import setupClientLifecycle from "../../../src/client/setup/lifecycle.mjs";

it("connects optional handler registration to lifecycle cleanup", () => {
  const registerHandlers = jest.fn();
  const lifecycle = setupClientLifecycle({
    client: {},
    clearLocalesFn: jest.fn(),
    registerHandlers,
  });

  lifecycle.registerOptionalHandlers({});

  expect(registerHandlers).toHaveBeenCalledWith(
    expect.objectContaining({ cleanup: lifecycle.cleanup, registrations: lifecycle.registrations }),
  );
});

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
