import resolveClientSetupConfiguration from "./configuration.mjs";
import prepareClientSetupPaths from "./paths.mjs";

const prepareClientSetup = (options = {}) => {
  const configuration = resolveClientSetupConfiguration(options);
  if (configuration === null) return null;
  return { ...prepareClientSetupPaths(options), ...configuration };
};

export default prepareClientSetup;
