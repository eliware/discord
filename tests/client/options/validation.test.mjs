import validateClientOptionMaps from "../../../src/client/options/validation.mjs";

describe("validateClientOptionMaps", () => {
  it("rejects unknown intent and partial names", () => {
    expect(() => validateClientOptionMaps({ Bad: true }, undefined)).toThrow("Unknown intents key");
    expect(() => validateClientOptionMaps(undefined, { Bad: true })).toThrow(
      "Unknown partials key",
    );
  });

  it("rejects non-boolean intent and partial values", () => {
    expect(() => validateClientOptionMaps({ Guilds: 1 }, undefined)).toThrow(
      "intents.Guilds must be a boolean.",
    );
    expect(() => validateClientOptionMaps(undefined, { Channel: "yes" })).toThrow(
      "partials.Channel must be a boolean.",
    );
  });

  it("accepts omitted option maps", () => {
    expect(validateClientOptionMaps(undefined, undefined)).toBeUndefined();
  });
});
