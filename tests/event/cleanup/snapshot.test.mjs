import createEventCleanup from "../../../src/event/cleanup/snapshot.mjs";

it("returns a no-op when the client cannot list or remove listeners", () => {
  expect(() => createEventCleanup({})()).not.toThrow();
});
