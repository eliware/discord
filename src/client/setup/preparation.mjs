import coordinateClientSetup from "./coordinator.mjs";
import prepareClientSetupPaths from "./paths.mjs";

const prepareClientSetup = (options = {}) => {
  const configuration = coordinateClientSetup(options);
  if (configuration === null) return null;
  return { ...prepareClientSetupPaths(options), ...configuration };
};

export default prepareClientSetup;
