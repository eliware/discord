import createClientLifecycleState from "../../../../src/client/setup/lifecycle/state.mjs";

it("stores event cleanup and registration state", () => {
  const state = createClientLifecycleState();
  const cleanupEvents = () => {};

  expect(state.registrations).toEqual({});
  expect(state.getCleanupEvents()()).toBeUndefined();
  state.setCleanupEvents(cleanupEvents);
  expect(state.getCleanupEvents()).toBe(cleanupEvents);
});
