import { jest } from "@jest/globals";
import createAttachmentErrorHandler from "../../src/event/errors/attachment.mjs";
import reportEventAttachmentFailure from "../../src/event/failure-reporting.mjs";

it("logs an unmarked handler failure", () => {
  const error = new Error("handler failed");
  const log = { error: jest.fn() };
  reportEventAttachmentFailure({
    error,
    eventName: "ready",
    log,
    attachmentError: createAttachmentErrorHandler(),
  });
  expect(log.error).toHaveBeenCalledWith("Failed to load event ready:", error);
});

it("rethrows a marked attachment failure", () => {
  const error = new Error("attach failed");
  const attachmentError = createAttachmentErrorHandler();
  attachmentError.mark(error);
  const log = { error: jest.fn() };
  expect(() =>
    reportEventAttachmentFailure({ error, eventName: "ready", log, attachmentError }),
  ).toThrow(error);
  expect(log.error).not.toHaveBeenCalled();
});
