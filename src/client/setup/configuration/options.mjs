import createClientOptions from "../../options/create.mjs";

const createClientSetupOptions = ({ intents, partials, clientOptions }) =>
  createClientOptions(intents, partials, clientOptions);

export default createClientSetupOptions;
