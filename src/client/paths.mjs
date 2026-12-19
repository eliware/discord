import { path } from "@eliware/common/path";

import resolveClientRoot from "./paths/root.mjs";

const resolveClientPaths = ({
  rootDir = resolveClientRoot(),
  localesDir = path(rootDir, "locales"),
  commandsDir = path(rootDir, "commands"),
  eventsDir = path(rootDir, "events"),
} = {}) => ({ localesDir, commandsDir, eventsDir });

export default resolveClientPaths;
