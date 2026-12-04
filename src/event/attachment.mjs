import createEventListener from "./listener/create.mjs";
import registerEventListener from "./listener/register.mjs";
import runEventAttachment from "./attachment-workflow.mjs";

const attachEventHandler = async ({
  client,
  context,
  log,
  msg,
  eventName,
  commandHandlers,
  handler,
  onHandlerError,
  attachmentError,
  listeners,
  loadedEvents,
}) => {
  const attached = runEventAttachment({
    eventName,
    log,
    attachmentError,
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
      registerEventListener({ client, eventName, listener, listeners, attachmentError });
    },
  });
  if (attached) loadedEvents.push(eventName);
};

export default attachEventHandler;
