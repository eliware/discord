import { jest } from "@jest/globals";

const DefaultClient = jest.fn();
jest.unstable_mockModule("discord.js", () => ({
  Client: DefaultClient,
  GatewayIntentBits: { Guilds: 1 },
  Partials: { Message: 1, Channel: 2, Reaction: 3 },
}));
const createDiscordClient = (await import("../../src/client/factory.mjs")).default;

it("constructs a client with resolved options", () => {
  const client = {};
  const ClientClass = jest.fn(() => client);

  expect(
    createDiscordClient({
      intents: { Guilds: true },
      partials: { Message: true },
      clientOptions: { applicationId: "app-id" },
      ClientClass,
    }),
  ).toBe(client);
  expect(ClientClass).toHaveBeenCalledWith({
    intents: [1],
    partials: [1, 2, 3],
    applicationId: "app-id",
  });
});

it("uses the default client options when no arguments are given", () => {
  createDiscordClient();
  expect(DefaultClient).toHaveBeenCalledWith({
    intents: [],
    partials: [1, 2, 3],
  });
});

it("passes custom client options through option resolution", () => {
  const client = {};
  const ClientClass = jest.fn(() => client);
  createDiscordClient({
    clientOptions: { applicationId: "custom-app" },
    ClientClass,
  });
  expect(ClientClass).toHaveBeenCalledWith({
    intents: [],
    partials: [1, 2, 3],
    applicationId: "custom-app",
  });
});
