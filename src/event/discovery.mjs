import { log as logger } from "@eliware/common/log";
import loadEventHandler from "./handler-loader.mjs";
import discoverEventDirectory from "./discovery/directory.mjs";
import resolveEventFiles from "./discovery/files.mjs";

/** Find event files and load valid handlers. */
const discoverEventHandlers = async ({
  eventsDir,
  log = logger,
  fsLib,
  importFn = (filePath) => import(filePath),
} = {}) => {
  const files = resolveEventFiles(discoverEventDirectory({ eventsDir, fsLib, log }));
  const handlers = [];
  for (const { eventName } of files) {
    const handler = await loadEventHandler({ eventName, eventsDir, importFn, log });
    if (handler) handlers.push({ eventName, handler });
  }
  return handlers;
};

export default discoverEventHandlers;
