const createWrappedAttachmentError = (error) =>
  new Error("Discord event listener attachment failed.", { cause: error });

export default createWrappedAttachmentError;
