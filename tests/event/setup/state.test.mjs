import createEventSetupState from "../../../src/event/setup/state.mjs";

it("creates empty event collections", () => {
  expect(createEventSetupState()).toEqual({ loadedEvents: [], listeners: [] });
});
