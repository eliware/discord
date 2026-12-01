const createAttachmentErrorHandler = () => ({
  mark: (error) => {
    if (error && (typeof error === "object" || typeof error === "function")) {
      try {
        error.eventListenerAttach = true;
        return error;
      } catch {}
    }
    const markedError = new Error("Discord event listener attachment failed.", { cause: error });
    markedError.eventListenerAttach = true;
    return markedError;
  },
  isMarked: (error) => Boolean(error && error.eventListenerAttach),
});

export default createAttachmentErrorHandler;
