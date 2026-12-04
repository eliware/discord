import prepareClientSetup from "./setup/preparation.mjs";
import setupClientInstance from "./setup/instance-setup.mjs";
import createDiscordClient from "./setup/client.mjs";

const setupDiscordClient = (options = {}) => {
  const prepared = prepareClientSetup(options);
  if (prepared === null) return null;
  const client = createDiscordClient({ options: prepared.clientOptions });
  return {
    ...prepared,
    ...setupClientInstance({ client, ...prepared, log: options.log }),
  };
};

export default setupDiscordClient;
