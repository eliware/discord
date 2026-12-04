import { jest } from "@jest/globals";

const DefaultClient = jest.fn();
jest.unstable_mockModule("discord.js", () => ({
  Client: DefaultClient,
  GatewayIntentBits: { Guilds: 1 },
  Partials: { Message: 1, Channel: 2, Reaction: 3 },
}));
const createDiscordClient = (await import("../../../src/client/setup/client.mjs")).default;

it("constructs a client with resolved options", () => {
  const client = {};
  const ClientClass = jest.fn(() => client);
  const options = { intents: [1], partials: [2], applicationId: "app-id" };

  expect(createDiscordClient({ options, ClientClass })).toBe(client);
  expect(ClientClass).toHaveBeenCalledWith(options);
});

it("uses the default client options when no arguments are given", () => {
  createDiscordClient();
  expect(DefaultClient).toHaveBeenCalledWith(undefined);
});
