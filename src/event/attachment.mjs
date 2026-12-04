import createEventListener from "./listener/create.mjs";
import createAttachmentErrorHandler from "./errors/attachment.mjs";
import registerEventListener from "./listener/register.mjs";
import reportEventAttachmentFailure from "./failure-reporting.mjs";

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
    registerEventListener({ client, eventName, listener, listeners, attachmentError });
    loadedEvents.push(eventName);
  } catch (error) {
    reportEventAttachmentFailure({ error, eventName, log, attachmentError });
  }
};

export default attachEventHandler;
