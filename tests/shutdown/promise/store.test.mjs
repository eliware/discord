import storeShutdownPromise from "../../../src/shutdown/promise/store.mjs";

it("stores a shutdown promise for a client", () => {
  const client = {};
  const shutdownPromise = Promise.resolve();
  const shutdownPromises = new WeakMap();

  expect(storeShutdownPromise({ client, shutdownPromise, shutdownPromises })).toBe(shutdownPromise);
  expect(shutdownPromises.get(client)).toBe(shutdownPromise);
});
