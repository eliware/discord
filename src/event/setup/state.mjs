import cleanupEventListeners from "../listener-cleanup.mjs";
import createAttachmentErrorHandler from "../errors/attachment.mjs";

const createEventSetupState = (client) => {
  const loadedEvents = [];
  const listeners = [];
  const attachmentError = createAttachmentErrorHandler();
  const cleanup = () => cleanupEventListeners(client, listeners);

  return { loadedEvents, listeners, attachmentError, cleanup };
};

export default createEventSetupState;
