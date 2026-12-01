const cleanupFailedStartup = async ({ cleanup, error }) => {
  await cleanup();
  throw error;
};

export default cleanupFailedStartup;
