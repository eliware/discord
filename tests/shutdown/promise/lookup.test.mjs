import findShutdownPromise from "../../../src/shutdown/promise/lookup.mjs";

it("returns the cached shutdown promise", () => {
  const client = {};
  const shutdownPromise = Promise.resolve();
  const shutdownPromises = new WeakMap([[client, shutdownPromise]]);

  expect(findShutdownPromise({ client, shutdownPromises })).toBe(shutdownPromise);
  expect(findShutdownPromise({ client: {}, shutdownPromises })).toBeUndefined();
});
