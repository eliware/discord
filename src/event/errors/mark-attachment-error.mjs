import createWrappedAttachmentError from "./wrapped-error.mjs";

const markAttachmentError = (error) => {
  if (error && (typeof error === "object" || typeof error === "function")) {
    try {
      error.eventListenerAttach = true;
      return error;
    } catch {}
  }
  return createWrappedAttachmentError(error);
};

export default markAttachmentError;
