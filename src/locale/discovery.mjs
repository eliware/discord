import discoverLocaleFilesByPolicy from "./discovery/policy.mjs";

const discoverLocaleFiles = (options = {}) => discoverLocaleFilesByPolicy(options);

export default discoverLocaleFiles;
