import createClientSetupOptions from "../../../../src/client/setup/configuration/options.mjs";

it("creates client options from setup values", () => {
  expect(
    createClientSetupOptions({ intents: undefined, partials: undefined, clientOptions: {} }),
  ).toEqual({
    intents: [],
    partials: expect.any(Array),
  });
});
