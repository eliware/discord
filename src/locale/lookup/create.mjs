import { log as logger } from "@eliware/common/log";
import resolveLocaleLookupMessage from "./message.mjs";

const createLocaleMessageLookup =
  (locales) =>
  (locale, key, defaultValue = "An important error occurred.", log = logger) =>
    resolveLocaleLookupMessage({ locales, locale, key, defaultValue, log });

export default createLocaleMessageLookup;
