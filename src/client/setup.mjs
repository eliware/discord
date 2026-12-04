import resolveClientSetupConfiguration from "./setup/configuration.mjs";
import setupClientInstance from "./setup/instance-setup.mjs";

const setupDiscordClient = (options = {}) => {
  const configuration = resolveClientSetupConfiguration(options);
  if (configuration === null) return null;
  return {
    ...configuration,
    ...setupClientInstance({ ...configuration, log: options.log }),
  };
};

export default setupDiscordClient;
