import { jest } from "@jest/globals";
import registerEventListener from "../../../src/event/listener/register.mjs";
import markAttachmentError from "../../../src/event/errors/mark-attachment-error.mjs";
import isAttachmentErrorMarked from "../../../src/event/errors/is-attachment-error-marked.mjs";

it("tracks and attaches the event listener", () => {
  const client = { on: jest.fn() };
  const listener = jest.fn();
  const listeners = [];

  registerEventListener({
    client,
    eventName: "ready",
    listener,
    listeners,
    markAttachmentError,
  });

  expect(client.on).toHaveBeenCalledWith("ready", listener);
  expect(listeners).toEqual([["ready", listener]]);
});

it("marks listener attachment failures", () => {
  const error = new Error("attach failed");
  const client = {
    on: jest.fn(() => {
      throw error;
    }),
  };
  const listeners = [];

  expect(() =>
    registerEventListener({
      client,
      eventName: "ready",
      listener: jest.fn(),
      listeners,
      markAttachmentError,
    }),
  ).toThrow(error);
  expect(isAttachmentErrorMarked(error)).toBe(true);
  expect(listeners).toHaveLength(1);
});
