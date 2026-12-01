import { GatewayIntentBits, Partials } from "discord.js";
import { INTENT_MAP, PARTIALS_MAP } from "../../../src/client/options/maps.mjs";

describe("client option maps", () => {
  it("maps Discord names to Discord.js values", () => {
    expect(INTENT_MAP.Guilds).toBe(GatewayIntentBits.Guilds);
    expect(PARTIALS_MAP.User).toBe(Partials.User);
  });
});
