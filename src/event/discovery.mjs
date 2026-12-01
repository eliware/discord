import { log as logger } from "@eliware/common/log";
import loadEventHandler from "./handler-loader.mjs";
import readEventDirectory from "./directory-reader.mjs";
import filterEventFiles from "./discovery/filter.mjs";

/** Find event files and load valid handlers. */
const discoverEventHandlers = async ({
  eventsDir,
  log = logger,
  fsLib,
  importFn = (filePath) => import(filePath),
} = {}) => {
  let files;
  try {
    files = filterEventFiles(readEventDirectory({ eventsDir, fsLib }));
  } catch {
    log.warn(`Events directory missing or unreadable: ${eventsDir}`);
    return undefined;
  }
  const handlers = [];
  for (const file of files) {
    const eventName = file.replace(/\.mjs$/, "");
    const handler = await loadEventHandler({ eventName, eventsDir, importFn, log });
    if (handler) handlers.push({ eventName, handler });
  }
  return handlers;
};

export default discoverEventHandlers;
