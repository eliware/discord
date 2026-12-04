import coordinateClientSetup from "./setup/coordinator.mjs";
import resolveClientPaths from "./paths.mjs";
import setupClientInstance from "./setup/instance-setup.mjs";
import createDiscordClient from "./setup/client.mjs";

const setupDiscordClient = (options = {}) => {
  const configuration = coordinateClientSetup(options);
  if (configuration === null) return null;
  const prepared = { ...resolveClientPaths(options), ...configuration };
  const client = createDiscordClient({ options: prepared.clientOptions });
  return {
    ...prepared,
    ...setupClientInstance({ client, ...prepared, log: options.log }),
  };
};

export default setupDiscordClient;
