import validateBooleanMap from "../../option/boolean-map.mjs";
import allowedKeys from "./allowed-keys.mjs";

const validateClientOptionMaps = (intents, partials) => {
  validateBooleanMap(intents, allowedKeys.intents, "intents");
  validateBooleanMap(partials, allowedKeys.partials, "partials");
};

export default validateClientOptionMaps;
