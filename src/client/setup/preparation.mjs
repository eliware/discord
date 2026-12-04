import resolveClientSetupConfiguration from "./configuration.mjs";
import resolveClientPaths from "../paths.mjs";

const prepareClientSetup = (options = {}) => {
  const configuration = resolveClientSetupConfiguration(options);
  if (configuration === null) return null;
  return { ...resolveClientPaths(options), ...configuration };
};

export default prepareClientSetup;
