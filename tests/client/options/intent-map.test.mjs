import { GatewayIntentBits } from "discord.js";
import intentMap from "../../../src/client/options/intent-map.mjs";

it("maps public intent names to Discord.js values", () => {
  expect(intentMap.Guilds).toBe(GatewayIntentBits.Guilds);
  expect(intentMap.MessageContent).toBe(GatewayIntentBits.MessageContent);
});
