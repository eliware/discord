import { jest } from "@jest/globals";
import createShutdownCleanupCallbacks from "../../src/shutdown/cleanup-callbacks.mjs";

it("creates locale and client cleanup callbacks", async () => {
  const clearLocalesFn = jest.fn();
  const removeHandlers = jest.fn();
  const client = { destroy: jest.fn() };
  const callbacks = createShutdownCleanupCallbacks({
    client,
    clearLocalesFn,
    signalRegistration: { removeHandlers },
  });

  callbacks.cleanupLocales();
  await callbacks.cleanupClient();

  expect(clearLocalesFn).toHaveBeenCalledTimes(1);
  expect(removeHandlers).toHaveBeenCalledTimes(1);
  expect(client.destroy).toHaveBeenCalledTimes(1);
});
