import {
  clearLocales,
  locales,
  msg,
  setupLocales,
  type SetupLocalesOptions,
  type SetupLocalesResult,
} from "@eliware/discord/locales";

const options: SetupLocalesOptions = { localesDir: "/app/locales" };
const setupResult: SetupLocalesResult = setupLocales(options);
const message: string = msg("en-US", "hello", "Hello");
const loadedLocale: Record<string, string> | undefined = locales["en-US"];

clearLocales();
void [setupResult, message, loadedLocale];

// @ts-expect-error Locale paths must be strings.
setupLocales({ localesDir: 42 });
