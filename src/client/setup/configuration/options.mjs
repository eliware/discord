import validateClientOptionMaps from "../../options/validation.mjs";
import createClientOptions from "../../options/create.mjs";

const createClientSetupOptions = ({ intents, partials, clientOptions }) => {
  validateClientOptionMaps(intents, partials);
  return createClientOptions(intents, partials, clientOptions);
};

export default createClientSetupOptions;
