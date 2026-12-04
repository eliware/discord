import { jest } from "@jest/globals";

const loadCommandDefinitions = jest.fn();
const loadCommandHandler = jest.fn();
const createCommandCollectionResult = jest.fn((commands) =>
  commands.reduce(
    (result, { name, definition, handler }) => {
      result.commandDefs.push(definition);
      result.commandHandlers[name] = handler;
      return result;
    },
    { commandDefs: [], commandHandlers: {} },
  ),
);
jest.unstable_mockModule("../../src/command/collection/definitions.mjs", () => ({
  default: loadCommandDefinitions,
}));
jest.unstable_mockModule("../../src/command/handler-loader.mjs", () => ({
  default: loadCommandHandler,
}));
jest.unstable_mockModule("../../src/command/collection/result.mjs", () => ({
  default: createCommandCollectionResult,
}));
const createCommandCollection = (await import("../../src/command/collection.mjs")).default;

afterEach(() => {
  jest.clearAllMocks();
});

it("collects definitions with matching handlers", async () => {
  const definition = { name: "ping" };
  const handler = jest.fn();
  loadCommandDefinitions.mockReturnValue([{ name: "ping", definition }]);
  loadCommandHandler.mockResolvedValue(handler);

  await expect(
    createCommandCollection({
      files: ["ping.json"],
      commandsDir: "commands",
      fsLib: {},
      importFn: jest.fn(),
      log: {},
    }),
  ).resolves.toEqual({ commandDefs: [definition], commandHandlers: { ping: handler } });
  expect(createCommandCollectionResult).toHaveBeenCalledWith([
    { name: "ping", definition, handler },
  ]);
});

it("omits definitions without handlers", async () => {
  loadCommandDefinitions.mockReturnValue([{ name: "ping", definition: { name: "ping" } }]);
  loadCommandHandler.mockResolvedValue(undefined);

  await expect(
    createCommandCollection({
      files: ["ping.json"],
      commandsDir: "commands",
      fsLib: {},
      importFn: jest.fn(),
      log: {},
    }),
  ).resolves.toEqual({ commandDefs: [], commandHandlers: {} });
  expect(createCommandCollectionResult).toHaveBeenCalledWith([]);
});

it("returns empty collections when no definitions exist", async () => {
  loadCommandDefinitions.mockReturnValue([]);

  await expect(
    createCommandCollection({
      files: [],
      commandsDir: "commands",
      fsLib: {},
      importFn: jest.fn(),
      log: {},
    }),
  ).resolves.toEqual({ commandDefs: [], commandHandlers: {} });
  expect(loadCommandHandler).not.toHaveBeenCalled();
  expect(createCommandCollectionResult).toHaveBeenCalledWith([]);
});
