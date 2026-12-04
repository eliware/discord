import { jest } from "@jest/globals";
import isEventListenerAdded from "../../../src/event/cleanup/is-added.mjs";

it("detects listeners absent from the event snapshot", () => {
  const existing = jest.fn();
  const added = jest.fn();
  const snapshot = new Map([["ready", [existing]]]);
  expect(isEventListenerAdded("ready", added, snapshot)).toBe(true);
  expect(isEventListenerAdded("ready", existing, snapshot)).toBe(false);
  expect(isEventListenerAdded("custom", added, snapshot)).toBe(true);
});
