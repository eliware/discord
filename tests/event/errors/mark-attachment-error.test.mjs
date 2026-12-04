import markAttachmentError from "../../../src/event/errors/mark-attachment-error.mjs";

it("marks an error object in place", () => {
  const error = new Error("attach failed");

  expect(markAttachmentError(error)).toBe(error);
  expect(error.eventListenerAttach).toBe(true);
});

it("wraps a primitive error with its cause", () => {
  const error = markAttachmentError("attach failed");

  expect(error).toBeInstanceOf(Error);
  expect(error.cause).toBe("attach failed");
  expect(error.eventListenerAttach).toBe(true);
});

it("wraps an error that cannot be marked", () => {
  const cause = Object.freeze(new Error("attach failed"));
  const error = markAttachmentError(cause);

  expect(error).not.toBe(cause);
  expect(error.cause).toBe(cause);
  expect(error.eventListenerAttach).toBe(true);
});
