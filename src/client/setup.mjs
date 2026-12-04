import resolveClientSetupConfiguration from "./setup/configuration.mjs";
import setupClientInstance from "./setup/instance-setup.mjs";
import resolveClientPaths from "./paths.mjs";

const setupDiscordClient = (options = {}) => {
  const paths = resolveClientPaths(options);
  const configuration = resolveClientSetupConfiguration(options);
  if (configuration === null) return null;
  return {
    ...paths,
    ...configuration,
    ...setupClientInstance({ ...configuration, log: options.log }),
  };
};

export default setupDiscordClient;
