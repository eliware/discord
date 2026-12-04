const reportEventAttachmentFailure = ({ error, eventName, log, attachmentError }) => {
  if (attachmentError.isMarked(error)) throw error;
  log.error(`Failed to load event ${eventName}:`, error);
};

export default reportEventAttachmentFailure;
