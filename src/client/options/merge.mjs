const mergeClientOptions = (normalizedOptions, clientOptions = {}) => ({
  ...normalizedOptions,
  ...clientOptions,
});

export default mergeClientOptions;
