import loadCommandDefinitions from "./collection/definitions.mjs";
import createCommandCollectionResult from "./collection/result.mjs";
import loadCommandHandler from "./handler-loader.mjs";

const createCommandCollection = async ({ files, commandsDir, fsLib, importFn, log }) => {
  const commands = [];
  for (const { name, definition } of loadCommandDefinitions({
    files,
    commandsDir,
    fsLib,
    log,
  })) {
    const handler = await loadCommandHandler({ name, commandsDir, fsLib, importFn, log });
    if (!handler) continue;
    commands.push({ name, definition, handler });
  }
  return createCommandCollectionResult(commands);
};

export default createCommandCollection;
