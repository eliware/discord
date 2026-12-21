import { jest } from "@jest/globals";
import createShutdownCleanupCallbacks from "../../src/shutdown/cleanup-callbacks.mjs";

it("creates locale and client cleanup callbacks", () => {
  const clearLocalesFn = jest.fn();
  const removeHandlers = jest.fn();
  const client = { destroy: jest.fn() };
  const callbacks = createShutdownCleanupCallbacks({
    client,
    clearLocalesFn,
    signalRegistration: { removeHandlers },
  });

  expect(callbacks.cleanupLocales).toEqual(expect.any(Function));
  expect(callbacks.cleanupClient).toEqual(expect.any(Function));
});
