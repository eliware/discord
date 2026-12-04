import shutdownPromises from "../../src/shutdown/promise-store.mjs";

it("stores shutdown promises by client reference", () => {
  expect(shutdownPromises).toEqual(expect.any(WeakMap));
});
