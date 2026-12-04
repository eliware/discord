const runFailureSafeCleanup = async ({ cleanupEvents, cleanupLocales, cleanupClient }) => {
  try {
    cleanupEvents();
  } finally {
    try {
      cleanupLocales();
    } finally {
      await cleanupClient();
    }
  }
};

export default runFailureSafeCleanup;
