import createAttachmentErrorHandler from "../../../src/event/errors/attachment.mjs";

describe("createAttachmentErrorHandler", () => {
  it("marks and recognizes attachment errors", () => {
    const error = new Error("attach failed");
    const handler = createAttachmentErrorHandler();
    expect(handler.mark(error)).toBe(error);
    expect(error.eventListenerAttach).toBe(true);
    expect(handler.isMarked(error)).toBe(true);
    expect(handler.isMarked(new Error("load failed"))).toBe(false);
  });

  it("wraps primitive attachment failures without losing their cause", () => {
    const handler = createAttachmentErrorHandler();
    const error = handler.mark("attach failed");
    expect(error).toBeInstanceOf(Error);
    expect(error.cause).toBe("attach failed");
    expect(handler.isMarked(error)).toBe(true);
  });
});
