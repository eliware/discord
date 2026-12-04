import { path } from "@eliware/common/path";

const readCommandDefinition = ({ file, commandsDir, fsLib, log }) => {
  try {
    return JSON.parse(fsLib.readFileSync(path(commandsDir, file), "utf8"));
  } catch (error) {
    log.error(`Failed to load command definition for ${file}:`, error);
    return undefined;
  }
};

export default readCommandDefinition;
