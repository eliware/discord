import filterCommandFiles from "./discovery/filter.mjs";

const discoverCommandFiles = ({ commandsDir, fsLib, log }) => {
  let files;
  try {
    if (fsLib.existsSync && !fsLib.existsSync(commandsDir)) {
      log.warn(`Commands directory does not exist: ${commandsDir}`);
      return [];
    }
    files = fsLib.readdirSync(commandsDir);
  } catch {
    log.warn(`Commands directory missing or unreadable: ${commandsDir}`);
    return [];
  }
  return filterCommandFiles(files);
};

export default discoverCommandFiles;
