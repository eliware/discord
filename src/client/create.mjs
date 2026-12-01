import createClientOptions from "./options/create.mjs";

const createDiscordClientOptions = ({ intents, partials, clientOptions } = {}) =>
  createClientOptions(intents, partials, clientOptions);

export default createDiscordClientOptions;
