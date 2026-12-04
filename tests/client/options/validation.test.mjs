import validateClientOptionMaps from "../../../src/client/options/validation.mjs";

describe("validateClientOptionMaps", () => {
  it.each([
    ["intents", { Bad: true }, undefined, "Unknown intents key"],
    ["partials", undefined, { Bad: true }, "Unknown partials key"],
    ["intents", { Guilds: 1 }, undefined, "intents.Guilds must be a boolean."],
    ["partials", undefined, { Channel: "yes" }, "partials.Channel must be a boolean."],
  ])("rejects invalid %s maps", (_name, intents, partials, message) => {
    expect(() => validateClientOptionMaps(intents, partials)).toThrow(message);
  });

  it("accepts omitted option maps", () => {
    expect(validateClientOptionMaps(undefined, undefined)).toBeUndefined();
  });
});
