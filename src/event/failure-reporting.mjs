const reportEventAttachmentFailure = ({ error, eventName, log, isAttachmentErrorMarked }) => {
  if (isAttachmentErrorMarked(error)) throw error;
  log.error(`Failed to load event ${eventName}:`, error);
};

export default reportEventAttachmentFailure;
