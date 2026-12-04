import prepareClientSetup from "./setup/prepare.mjs";
import setupClientInstance from "./setup/instance-setup.mjs";

const setupDiscordClient = (options = {}) => {
  const prepared = prepareClientSetup(options);
  if (prepared === null) return null;
  return {
    ...prepared,
    ...setupClientInstance({ ...prepared, log: options.log }),
  };
};

export default setupDiscordClient;
