import resolveClientSetupConfiguration from "./configuration.mjs";
import resolveClientSetupPaths from "./paths.mjs";

const prepareClientSetup = (options = {}) => {
  const paths = resolveClientSetupPaths(options);
  const configuration = resolveClientSetupConfiguration(options);
  return configuration === null ? null : { ...paths, ...configuration };
};

export default prepareClientSetup;
