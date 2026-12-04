import { Client } from "discord.js";

const createDiscordClient = ({ options } = {}) => new Client(options);

export default createDiscordClient;
