import { INTENT_MAP } from "./maps.mjs";

const defaults = {
  intents: Object.fromEntries(Object.keys(INTENT_MAP).map((key) => [key, false])),
  partials: { Message: true, Channel: true, Reaction: true },
};

export default defaults;
