const findShutdownPromise = ({ client, shutdownPromises }) => shutdownPromises.get(client);

export default findShutdownPromise;
