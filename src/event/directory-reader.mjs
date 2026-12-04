import { readdirSync } from "fs";

const readEventDirectory = ({ eventsDir, fsLib = { readdirSync } } = {}) =>
  fsLib.readdirSync(eventsDir);

export default readEventDirectory;
