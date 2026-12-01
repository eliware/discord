import { jest } from "@jest/globals";
import captureEventSnapshot from "../../../src/event/cleanup/capture-snapshot.mjs";

it("captures the client event listener map", () => {
  const listener = jest.fn();
  const client = {
    eventNames: jest.fn(() => ["ready"]),
    listeners: jest.fn(() => [listener]),
    off: jest.fn(),
  };
  expect(captureEventSnapshot(client)).toEqual(new Map([["ready", [listener]]]));
});

it("returns no snapshot when cleanup methods are unavailable", () => {
  expect(captureEventSnapshot({})).toBeUndefined();
});
