import { Client } from "discord.js";
import createDiscordClientOptions from "./create.mjs";

const createDiscordClient = ({ intents, partials, clientOptions, ClientClass = Client } = {}) =>
  new ClientClass(createDiscordClientOptions({ intents, partials, clientOptions }));

export default createDiscordClient;
