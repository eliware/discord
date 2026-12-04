import { path } from "@eliware/common/path";

const resolveLocaleDirectory = (localesDir) =>
  localesDir ?? path(import.meta, "..", "..", "locales");

export default resolveLocaleDirectory;
