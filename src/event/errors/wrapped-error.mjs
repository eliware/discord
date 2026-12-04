const createWrappedAttachmentError = (error) => {
  const wrappedError = new Error("Discord event listener attachment failed.", { cause: error });
  wrappedError.eventListenerAttach = true;
  return wrappedError;
};

export default createWrappedAttachmentError;
