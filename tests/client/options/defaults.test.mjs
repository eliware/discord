import defaults from "../../../src/client/options/defaults.mjs";

describe("client option defaults", () => {
  it("sets all intents off", () => {
    expect(Object.values(defaults.intents).every((enabled) => !enabled)).toBe(true);
  });

  it("enables the default partial data types", () => {
    expect(defaults.partials).toEqual({ Message: true, Channel: true, Reaction: true });
  });
});
