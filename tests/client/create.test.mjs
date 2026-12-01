import { jest } from "@jest/globals";

jest.unstable_mockModule("discord.js", () => ({
  GatewayIntentBits: {},
  Partials: { Message: 1, Channel: 2, Reaction: 3 },
}));
const createDiscordClientOptions = (await import("../../src/client/create.mjs")).default;

it("resolves Discord client options", () => {
  expect(
    createDiscordClientOptions({
      intents: undefined,
      partials: undefined,
      clientOptions: { applicationId: "app-id" },
    }),
  ).toEqual({
    intents: [],
    partials: expect.any(Array),
    applicationId: "app-id",
  });
});

it("uses default options when no options are supplied", () => {
  expect(createDiscordClientOptions()).toEqual({
    intents: [],
    partials: [1, 2, 3],
  });
});
