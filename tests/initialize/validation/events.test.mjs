import validateEventSetupResult from "../../../src/initialize/validation/events.mjs";

it("accepts and returns an event setup result", () => {
  const result = { loadedEvents: ["ready"] };
  expect(validateEventSetupResult(result)).toBe(result);
});

it("rejects an invalid event setup result", () => {
  expect(() => validateEventSetupResult({ loadedEvents: "bad" })).toThrow(
    "setupEventsFn must return { loadedEvents, cleanup }.",
  );
});
