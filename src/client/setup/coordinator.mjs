import resolveClientSetupConfiguration from "./configuration.mjs";
import resolveClientPaths from "../paths.mjs";

const coordinateClientSetup = (options = {}) => {
  const paths = resolveClientPaths(options);
  const configuration = resolveClientSetupConfiguration(options);
  return configuration === null ? null : { ...paths, ...configuration };
};

export default coordinateClientSetup;
