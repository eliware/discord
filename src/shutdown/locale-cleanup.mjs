const cleanupShutdownLocales = (clearLocalesFn) => {
  if (typeof clearLocalesFn === "function") clearLocalesFn();
};

export default cleanupShutdownLocales;
