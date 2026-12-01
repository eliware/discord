import { Partials } from "discord.js";
import partialMap from "../../../src/client/options/partial-map.mjs";

it("maps public partial names to Discord.js values", () => {
  expect(partialMap.Message).toBe(Partials.Message);
  expect(partialMap.User).toBe(Partials.User);
});
