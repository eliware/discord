import { log as logger } from "@eliware/common/log";
import discoverEventDirectory from "./discovery/directory.mjs";
import resolveEventFiles from "./discovery/files.mjs";
import loadEventHandlers from "./discovery/handlers.mjs";

/** Find event files and load valid handlers. */
const discoverEventHandlers = async ({
  eventsDir,
  log = logger,
  fsLib,
  importFn = (filePath) => import(filePath),
} = {}) => {
  const files = resolveEventFiles(discoverEventDirectory({ eventsDir, fsLib, log }));
  return loadEventHandlers({ files, eventsDir, importFn, log });
};

export default discoverEventHandlers;
