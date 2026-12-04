import markAttachmentError from "./mark-attachment-error.mjs";
import isAttachmentErrorMarked from "./is-attachment-error-marked.mjs";

const createAttachmentErrorHandler = () => ({
  mark: markAttachmentError,
  isMarked: isAttachmentErrorMarked,
});

export default createAttachmentErrorHandler;
