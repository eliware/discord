import shutdownPromises from "./promise-store.mjs";

const getShutdownPromise = (client, createPromise) => {
  if (shutdownPromises.has(client)) return shutdownPromises.get(client);
  const shutdownPromise = createPromise();
  shutdownPromises.set(client, shutdownPromise);
  return shutdownPromise;
};

export default getShutdownPromise;
