import { log as logger } from "@eliware/common/log";
import discoverEventDirectory from "./discovery/directory.mjs";
import resolveEventFiles from "./discovery/files.mjs";
import loadEventHandlers from "./discovery/handlers.mjs";
import importEventModule from "./discovery/import.mjs";

/** Find event files and load valid handlers. */
const discoverEventHandlers = async ({
  eventsDir,
  log = logger,
  fsLib,
  importFn = importEventModule,
} = {}) => {
  const files = resolveEventFiles(discoverEventDirectory({ eventsDir, fsLib, log }));
  return loadEventHandlers({ files, eventsDir, importFn, log });
};

export default discoverEventHandlers;
