import createEventListener from "./listener/create.mjs";
import registerEventListener from "./listener/register.mjs";
import runEventAttachment from "./attachment-workflow.mjs";
import recordLoadedEvent from "./loaded-event.mjs";

const attachEventHandler = async ({
  client,
  context,
  log,
  msg,
  eventName,
  commandHandlers,
  handler,
  onHandlerError,
  markAttachmentError,
  isAttachmentErrorMarked,
  listeners,
  loadedEvents,
}) => {
  const attached = runEventAttachment({
    eventName,
    log,
    isAttachmentErrorMarked,
    attach: () => {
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
      registerEventListener({ client, eventName, listener, listeners, markAttachmentError });
    },
  });
  if (attached) recordLoadedEvent({ loadedEvents, eventName });
};

export default attachEventHandler;
