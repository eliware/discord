import { Routes } from "discord.js";

const resolvePurgeRoute = ({ clientId, guildId, routes = Routes }) =>
  guildId
    ? routes.applicationGuildCommands(clientId, guildId)
    : routes.applicationCommands(clientId);

export default resolvePurgeRoute;
