import { Client } from "discord.js";

const createDiscordClient = ({ options, ClientClass = Client } = {}) => new ClientClass(options);

export default createDiscordClient;
