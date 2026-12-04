import createEventSetupCleanup from "../../../src/event/setup/cleanup.mjs";

it("cleans up the registered event listeners", () => {
  const removed = [];
  const client = { off: (eventName, listener) => removed.push([eventName, listener]) };
  const listener = () => {};
  const listeners = [["ready", listener]];
  const cleanup = createEventSetupCleanup({ client, listeners });

  cleanup();

  expect(removed).toEqual([["ready", listener]]);
  expect(listeners).toEqual([]);
});
