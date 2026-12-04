import createEventAttachmentErrorHandler from "../../../src/event/setup/attachment-error.mjs";

it("creates an attachment error handler for event setup", () => {
  const handler = createEventAttachmentErrorHandler();

  expect(handler).toEqual({ mark: expect.any(Function), isMarked: expect.any(Function) });
});
