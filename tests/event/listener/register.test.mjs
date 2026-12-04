import { jest } from "@jest/globals";
import registerEventListener from "../../../src/event/listener/register.mjs";
import createAttachmentErrorHandler from "../../../src/event/errors/attachment.mjs";

it("tracks and attaches the event listener", () => {
  const client = { on: jest.fn() };
  const listener = jest.fn();
  const listeners = [];

  registerEventListener({
    client,
    eventName: "ready",
    listener,
    listeners,
    attachmentError: createAttachmentErrorHandler(),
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
  const attachmentError = createAttachmentErrorHandler();

  expect(() =>
    registerEventListener({
      client,
      eventName: "ready",
      listener: jest.fn(),
      listeners,
      attachmentError,
    }),
  ).toThrow(error);
  expect(attachmentError.isMarked(error)).toBe(true);
  expect(listeners).toHaveLength(1);
});
