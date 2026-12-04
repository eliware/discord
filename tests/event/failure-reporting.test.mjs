import { jest } from "@jest/globals";
import markAttachmentError from "../../src/event/errors/mark-attachment-error.mjs";
import isAttachmentErrorMarked from "../../src/event/errors/is-attachment-error-marked.mjs";
import reportEventAttachmentFailure from "../../src/event/failure-reporting.mjs";

it("logs an unmarked handler failure", () => {
  const error = new Error("handler failed");
  const log = { error: jest.fn() };
  reportEventAttachmentFailure({
    error,
    eventName: "ready",
    log,
    isAttachmentErrorMarked,
  });
  expect(log.error).toHaveBeenCalledWith("Failed to load event ready:", error);
});

it("rethrows a marked attachment failure", () => {
  const error = new Error("attach failed");
  markAttachmentError(error);
  const log = { error: jest.fn() };
  expect(() =>
    reportEventAttachmentFailure({ error, eventName: "ready", log, isAttachmentErrorMarked }),
  ).toThrow(error);
  expect(log.error).not.toHaveBeenCalled();
});
