import createEventListener from "./listener/create.mjs";
import createAttachmentErrorHandler from "./errors/attachment.mjs";

const attachmentError = createAttachmentErrorHandler();

const attachEventHandler = async ({
  client,
  context,
  log,
  msg,
  eventName,
  commandHandlers,
  handler,
  onHandlerError,
  listeners,
  loadedEvents,
}) => {
  try {
    if (!client) throw new Error("Discord client is undefined");
    const listener = createEventListener({
      client,
      context,
      log,
      msg,
      eventName,
      commandHandlers,
      handler,
      onHandlerError,
    });
    listeners.push([eventName, listener]);
    try {
      client.on(eventName, listener);
    } catch (error) {
      throw attachmentError.mark(error);
    }
    loadedEvents.push(eventName);
  } catch (error) {
    if (attachmentError.isMarked(error)) throw error;
    log.error(`Failed to load event ${eventName}:`, error);
  }
};

export default attachEventHandler;
