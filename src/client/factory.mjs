import { Client } from "discord.js";
import createClientOptions from "./options/create.mjs";

const createDiscordClient = ({ intents, partials, clientOptions, ClientClass = Client } = {}) =>
  new ClientClass(createClientOptions(intents, partials, clientOptions));

export default createDiscordClient;
