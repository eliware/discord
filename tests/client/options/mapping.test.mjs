import { Partials } from "discord.js";
import mapClientOptionMaps from "../../../src/client/options/mapping.mjs";

describe("mapClientOptionMaps", () => {
  it("ignores unknown intent and partial names", () => {
    expect(mapClientOptionMaps({ UnknownIntent: true }, { UnknownPartial: true })).toEqual({
      intents: [],
      partials: [Partials.Message, Partials.Channel, Partials.Reaction],
    });
  });
});
