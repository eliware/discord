import intentMap from "./intent-map.mjs";
import partialMap from "./partial-map.mjs";

const allowedKeys = {
  intents: new Set(Object.keys(intentMap)),
  partials: new Set(Object.keys(partialMap)),
};

export default allowedKeys;
