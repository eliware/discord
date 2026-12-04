import recordLoadedEvent from "../../src/event/loaded-event.mjs";

it("records a loaded event name", () => {
  const loadedEvents = [];
  recordLoadedEvent({ loadedEvents, eventName: "ready" });
  expect(loadedEvents).toEqual(["ready"]);
});
