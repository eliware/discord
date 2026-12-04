import { log as logger } from "@eliware/common/log";
import { readdirSync } from "fs";

const discoverEventDirectory = ({ eventsDir, fsLib, log = logger }) => {
  try {
    return (fsLib ?? { readdirSync }).readdirSync(eventsDir);
  } catch {
    log.warn(`Events directory missing or unreadable: ${eventsDir}`);
    return [];
  }
};

export default discoverEventDirectory;
