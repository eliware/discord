import { readdirSync } from "fs";
import { log as logger } from "@eliware/common/log";

const readEventDirectory = ({ eventsDir, fsLib = { readdirSync }, log = logger } = {}) => {
  try {
    return fsLib.readdirSync(eventsDir);
  } catch {
    log.warn(`Events directory missing or unreadable: ${eventsDir}`);
    return [];
  }
};

export default readEventDirectory;
