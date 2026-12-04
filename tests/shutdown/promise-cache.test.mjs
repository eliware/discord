import cacheShutdownPromise from "../../src/shutdown/promise-cache.mjs";

it("stores and retrieves a promise for one client", () => {
  const client = {};
  const shutdownPromise = Promise.resolve();

  expect(cacheShutdownPromise(client)).toBeUndefined();
  expect(cacheShutdownPromise(client, shutdownPromise)).toBe(shutdownPromise);
  expect(cacheShutdownPromise(client)).toBe(shutdownPromise);
});
