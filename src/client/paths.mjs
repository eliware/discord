import { path } from "@eliware/common/path";

const resolveClientPaths = ({
  rootDir = process.cwd(),
  localesDir = path(rootDir, "locales"),
  commandsDir = path(rootDir, "commands"),
  eventsDir = path(rootDir, "events"),
} = {}) => ({ localesDir, commandsDir, eventsDir });

export default resolveClientPaths;
