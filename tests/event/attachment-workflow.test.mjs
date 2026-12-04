import { jest } from "@jest/globals";
import createAttachmentErrorHandler from "../../src/event/errors/attachment.mjs";
import runEventAttachment from "../../src/event/attachment-workflow.mjs";

it("reports recoverable attachment failures", () => {
  const log = { error: jest.fn() };
  const attached = runEventAttachment({
    attach: () => {
      throw new Error("load failed");
    },
    eventName: "ready",
    log,
    attachmentError: createAttachmentErrorHandler(),
  });

  expect(attached).toBe(false);
  expect(log.error).toHaveBeenCalledWith("Failed to load event ready:", expect.any(Error));
});

it("rethrows marked attachment failures", () => {
  const error = new Error("attach failed");
  const attachmentError = createAttachmentErrorHandler();
  attachmentError.mark(error);

  expect(() =>
    runEventAttachment({
      attach: () => {
        throw error;
      },
      eventName: "ready",
      log: { error: jest.fn() },
      attachmentError,
    }),
  ).toThrow(error);
});
