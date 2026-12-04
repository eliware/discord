import { log as logger } from "@eliware/common/log";
import resolveLocaleLookupMessage from "./message.mjs";
import reportLookupAvailability from "./fallback-reporting.mjs";

const createLocaleMessageLookup =
  (locales) =>
  (locale, key, defaultValue = "An important error occurred.", log = logger) => {
    const result = resolveLocaleLookupMessage({ locales, locale, key, defaultValue, log });
    reportLookupAvailability({
      locale,
      usedFallback: result.usedFallback,
      available: result.available,
      log,
    });
    return result.message;
  };

export default createLocaleMessageLookup;
