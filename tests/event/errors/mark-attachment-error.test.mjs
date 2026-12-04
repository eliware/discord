import markAttachmentError from "../../../src/event/errors/mark-attachment-error.mjs";

it("marks an error object in place", () => {
  const error = new Error("attach failed");

  expect(markAttachmentError(error)).toBe(error);
  expect(error.eventListenerAttach).toBe(true);
});

it("marks a function error in place", () => {
  const error = () => {};
  expect(markAttachmentError(error)).toBe(error);
  expect(error.eventListenerAttach).toBe(true);
});

it("returns a marked replacement when the error cannot accept a marker", () => {
  expect(markAttachmentError(undefined)).toEqual(
    expect.objectContaining({ eventListenerAttach: true }),
  );
});
