import { jest } from "@jest/globals";
import removeAddedEventListeners from "../../../src/event/cleanup/remove-added.mjs";

it("removes only listeners that do not match the snapshot", () => {
  const existingListener = jest.fn();
  const addedListener = jest.fn();
  const client = {
    eventNames: () => ["ready", "custom"],
    listeners: (name) => (name === "ready" ? [existingListener, addedListener] : [addedListener]),
    off: jest.fn(),
  };
  const existing = new Map([["ready", [existingListener]]]);

  removeAddedEventListeners({ client, existing });

  expect(client.off).toHaveBeenCalledTimes(2);
  expect(client.off).toHaveBeenCalledWith("ready", addedListener);
  expect(client.off).toHaveBeenCalledWith("custom", addedListener);
});
