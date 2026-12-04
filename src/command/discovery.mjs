import filterCommandFiles from "./discovery/filter.mjs";
import readCommandDirectory from "./discovery/directory.mjs";

const discoverCommandFiles = ({ commandsDir, fsLib, log }) =>
  filterCommandFiles(readCommandDirectory({ commandsDir, fsLib, log }));

export default discoverCommandFiles;
