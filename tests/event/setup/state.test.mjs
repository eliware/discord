import createEventSetupState from "../../../src/event/setup/state.mjs";

it("creates event collections and cleanup for a client", () => {
  const removed = [];
  const client = { off: (eventName, listener) => removed.push([eventName, listener]) };
  const state = createEventSetupState(client);
  const listener = () => {};
  state.listeners.push(["ready", listener]);
  state.loadedEvents.push("ready");

  expect(state.loadedEvents).toEqual(["ready"]);
  expect(state.attachmentError.isMarked(new Error("unmarked"))).toBe(false);
  state.cleanup();
  expect(removed).toEqual([["ready", listener]]);
  expect(state.listeners).toEqual([]);
});
