import { jest } from "@jest/globals";
import createAddedEventListenerCleanup from "../../../src/event/cleanup/added-listeners.mjs";

it("returns a no-op when the client cannot list or remove listeners", () => {
  expect(() => createAddedEventListenerCleanup({})()).not.toThrow();
});

it("removes only listeners added after the cleanup snapshot", () => {
  const existing = jest.fn();
  const added = jest.fn();
  const client = {
    eventNames: jest.fn(() => ["ready"]),
    listeners: jest.fn().mockReturnValueOnce([existing]).mockReturnValueOnce([existing, added]),
    off: jest.fn(),
  };

  createAddedEventListenerCleanup(client)();

  expect(client.off).toHaveBeenCalledTimes(1);
  expect(client.off).toHaveBeenCalledWith("ready", added);
});
