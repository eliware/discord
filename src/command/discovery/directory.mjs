import directoryExists from "../../directory/existence.mjs";
import readCommandDirectoryEntries from "./directory-reader.mjs";

const readCommandDirectory = ({
  commandsDir,
  fsLib,
  log,
  readDirectory = readCommandDirectoryEntries,
}) => {
  try {
    if (!directoryExists({ directory: commandsDir, fsLib })) {
      log.warn(`Commands directory does not exist: ${commandsDir}`);
      return [];
    }
    return readDirectory({ commandsDir, fsLib });
  } catch {
    log.warn(`Commands directory missing or unreadable: ${commandsDir}`);
    return [];
  }
};

export default readCommandDirectory;
