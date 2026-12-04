import createWrappedAttachmentError from "../../../src/event/errors/wrapped-error.mjs";

it("creates a replacement attachment error with its cause", () => {
  const cause = new Error("attach failed");
  const error = createWrappedAttachmentError(cause);

  expect(error).toBeInstanceOf(Error);
  expect(error.message).toBe("Discord event listener attachment failed.");
  expect(error.cause).toBe(cause);
  expect(error.eventListenerAttach).toBe(true);
});
