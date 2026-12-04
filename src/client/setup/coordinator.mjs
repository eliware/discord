import resolveClientSetupConfiguration from "./configuration.mjs";

const coordinateClientSetup = (options = {}) => {
  return resolveClientSetupConfiguration(options);
};

export default coordinateClientSetup;
