const validateContextPolicy = (
  value,
  reservedKeys = new Set(["client", "log", "msg", "commandHandlers"]),
) => {
  for (const key of reservedKeys) {
    if (Object.hasOwn(value, key)) {
      throw new RangeError(`context cannot define reserved key: ${key}`);
    }
  }
};

export default validateContextPolicy;
