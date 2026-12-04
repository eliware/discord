import isAttachmentErrorMarked from "../../../src/event/errors/is-attachment-error-marked.mjs";

it("checks the attachment error marker", () => {
  expect(isAttachmentErrorMarked({ eventListenerAttach: true })).toBe(true);
  expect(isAttachmentErrorMarked(new Error("unmarked"))).toBe(false);
  expect(isAttachmentErrorMarked(undefined)).toBe(false);
});
