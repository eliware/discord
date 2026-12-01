const createAttachmentErrorHandler = () => ({
  mark: (error) => {
    error.eventListenerAttach = true;
    return error;
  },
  isMarked: (error) => Boolean(error?.eventListenerAttach),
});

export default createAttachmentErrorHandler;
