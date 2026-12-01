import defaults from "./defaults.mjs";
import { INTENT_MAP, PARTIALS_MAP } from "./maps.mjs";

const mapClientOptionMaps = (intents = {}, partials = {}) => ({
  intents: Object.entries({ ...defaults.intents, ...intents })
    .filter(([key, enabled]) => enabled && key in INTENT_MAP)
    .map(([key]) => INTENT_MAP[key]),
  partials: Object.entries({ ...defaults.partials, ...partials })
    .filter(([key, enabled]) => enabled && key in PARTIALS_MAP)
    .map(([key]) => PARTIALS_MAP[key]),
});

export default mapClientOptionMaps;
