import { jest } from "@jest/globals";
import removeAddedEventListeners from "../../../src/event/cleanup/remove-added.mjs";

it("removes listeners absent from the captured snapshot", () => {
  const existing = jest.fn();
  const added = jest.fn();
  const client = {
    eventNames: () => ["ready", "custom"],
    listeners: (name) => (name === "ready" ? [existing, added] : [added]),
    off: jest.fn(),
  };
  removeAddedEventListeners(client, new Map([["ready", [existing]]]));
  expect(client.off).toHaveBeenCalledWith("ready", added);
  expect(client.off).toHaveBeenCalledWith("custom", added);
});
