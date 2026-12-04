const storeShutdownPromise = ({ client, shutdownPromise, shutdownPromises }) => {
  shutdownPromises.set(client, shutdownPromise);
  return shutdownPromise;
};

export default storeShutdownPromise;
