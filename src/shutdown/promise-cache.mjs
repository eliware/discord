const shutdownPromises = new WeakMap();

const cacheShutdownPromise = (client, shutdownPromise) => {
  if (shutdownPromise === undefined) return shutdownPromises.get(client);
  shutdownPromises.set(client, shutdownPromise);
  return shutdownPromise;
};

export default cacheShutdownPromise;
