import cleanupFailedStartup from "../startup-cleanup.mjs";

const runClientStartup = async ({ start, cleanup }) => {
  try {
    return await start();
  } catch (error) {
    return cleanupFailedStartup({ cleanup, error });
  }
};

export default runClientStartup;
