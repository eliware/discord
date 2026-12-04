import { jest } from "@jest/globals";
import markAttachmentError from "../../src/event/errors/mark-attachment-error.mjs";
import isAttachmentErrorMarked from "../../src/event/errors/is-attachment-error-marked.mjs";
import runEventAttachment from "../../src/event/attachment-workflow.mjs";

it("reports recoverable attachment failures", () => {
  const log = { error: jest.fn() };
  const attached = runEventAttachment({
    attach: () => {
      throw new Error("load failed");
    },
    eventName: "ready",
    log,
    isAttachmentErrorMarked,
  });

  expect(attached).toBe(false);
  expect(log.error).toHaveBeenCalledWith("Failed to load event ready:", expect.any(Error));
});

it("rethrows marked attachment failures", () => {
  const error = new Error("attach failed");
  markAttachmentError(error);

  expect(() =>
    runEventAttachment({
      attach: () => {
        throw error;
      },
      eventName: "ready",
      log: { error: jest.fn() },
      isAttachmentErrorMarked,
    }),
  ).toThrow(error);
});
