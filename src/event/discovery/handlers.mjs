import loadEventHandler from "../handler-loader.mjs";

const loadEventHandlers = async ({
  files,
  eventsDir,
  importFn,
  log,
  loadHandler = loadEventHandler,
}) => {
  const handlers = [];
  for (const { eventName } of files) {
    const handler = await loadHandler({ eventName, eventsDir, importFn, log });
    if (handler) handlers.push({ eventName, handler });
  }
  return handlers;
};

export default loadEventHandlers;
