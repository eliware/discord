import createCommandCollectionResult from "../../../src/command/collection/result.mjs";

it("builds definition and handler collections", () => {
  const definition = { name: "ping" };
  const handler = () => {};

  expect(createCommandCollectionResult([{ name: "ping", definition, handler }])).toEqual({
    commandDefs: [definition],
    commandHandlers: { ping: handler },
  });
});

it("returns empty collections when no commands load", () => {
  expect(createCommandCollectionResult([])).toEqual({ commandDefs: [], commandHandlers: {} });
});

it("stores command names that match object prototype properties", () => {
  const handler = () => {};
  const result = createCommandCollectionResult([
    { name: "__proto__", definition: { name: "__proto__" }, handler },
  ]);
  expect(Object.hasOwn(result.commandHandlers, "__proto__")).toBe(true);
  expect(result.commandHandlers.__proto__).toBe(handler);
  expect(Object.getPrototypeOf(result.commandHandlers)).toBeNull();
});
