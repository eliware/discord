import { log as logger } from "@eliware/common/log";
import discoverEventHandlers from "./event/discovery.mjs";
import createDefaultEventErrorHandler from "./event/default/error-handler.mjs";
import createDefaultEventMessage from "./event/default/message.mjs";
import attachEventHandler from "./event/attachment.mjs";
import recordLoadedEvent from "./event/loaded-event.mjs";
import createEventSetupState from "./event/setup/state.mjs";
import markAttachmentError from "./event/errors/mark-attachment-error.mjs";
import isAttachmentErrorMarked from "./event/errors/is-attachment-error-marked.mjs";
import createEventSetupCleanup from "./event/setup/cleanup.mjs";
import cleanupAfterSetupFailure from "./event/setup/failure-cleanup.mjs";

/**
 * Load event handlers from a folder and attach them to a client.
 * @param {Object} options Setup values include the client, folder, message function, handlers, file methods, and module loader.
 * @returns {Promise<{ loadedEvents: string[] }>} Loaded event names and cleanup function.
 */
const setupEvents = async ({
  client,
  eventsDir,
  log = logger,
  msg = createDefaultEventMessage(log),
  commandHandlers = {},
  context = {},
  onHandlerError = createDefaultEventErrorHandler(log),
  fsLib,
  importFn,
} = {}) => {
  const state = createEventSetupState();
  const { loadedEvents, listeners } = state;
  const cleanup = createEventSetupCleanup({ client, listeners });
  try {
    const discoveredHandlers = await discoverEventHandlers({
      eventsDir,
      log,
      fsLib,
      importFn,
    });
    for (const { eventName, handler } of discoveredHandlers) {
      const attached = await attachEventHandler({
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
      });
      if (attached) recordLoadedEvent({ loadedEvents, eventName });
    }
  } catch (error) {
    cleanupAfterSetupFailure({ error, cleanup, log });
  }
  return { loadedEvents, cleanup };
};

export default setupEvents;
