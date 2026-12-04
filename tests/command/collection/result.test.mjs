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
