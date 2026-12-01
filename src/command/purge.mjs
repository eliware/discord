import runPurgeCoordinator from "./purge/coordinator.mjs";

const purgeCommands = (options) => runPurgeCoordinator(options);

export default purgeCommands;
