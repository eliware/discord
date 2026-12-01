import { log as logger } from "@eliware/common/log";

const configureLocaleLookup = (
  locale,
  key,
  defaultValue = "An important error occurred.",
  log = logger,
) => ({ locale, key, defaultValue, log });

export default configureLocaleLookup;
