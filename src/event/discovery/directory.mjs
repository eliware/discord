import { log as logger } from "@eliware/common/log";
import readEventDirectory from "../directory-reader.mjs";

const discoverEventDirectory = ({
  eventsDir,
  fsLib,
  log = logger,
  readDirectory = readEventDirectory,
}) => {
  try {
    return readDirectory({ eventsDir, fsLib });
  } catch {
    log.warn(`Events directory missing or unreadable: ${eventsDir}`);
    return [];
  }
};

export default discoverEventDirectory;
