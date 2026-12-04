const cleanupAfterSetupFailure = ({ error, cleanup, log }) => {
  try {
    cleanup();
  } catch (cleanupError) {
    log.error("Failed to clean up event listeners:", cleanupError);
  }
  throw error;
};

export default cleanupAfterSetupFailure;
