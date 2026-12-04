import mapClientOptionMaps from "./mapping.mjs";
import mergeClientOptions from "./merge.mjs";

const createClientOptions = (intents, partials, clientOptions = {}) => {
  return mergeClientOptions(mapClientOptionMaps(intents, partials), clientOptions);
};

export default createClientOptions;
