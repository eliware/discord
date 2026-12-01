import intentMap from "./intent-map.mjs";
import partialMap from "./partial-map.mjs";

const defaults = {
  intents: {},
  partials: { Message: true, Channel: true, Reaction: true },
};

const mapClientOptionMaps = (intents = {}, partials = {}) => ({
  intents: Object.entries({ ...defaults.intents, ...intents })
    .filter(([key, enabled]) => enabled && key in intentMap)
    .map(([key]) => intentMap[key]),
  partials: Object.entries({ ...defaults.partials, ...partials })
    .filter(([key, enabled]) => enabled && key in partialMap)
    .map(([key]) => partialMap[key]),
});

export default mapClientOptionMaps;
