import { path } from "@eliware/common/path";
import { readFileSync } from "fs";

const readLocaleFile = ({ file, localesDir, fsLib = { readFileSync } }) =>
  fsLib.readFileSync(path(localesDir, file), "utf8");

export default readLocaleFile;
