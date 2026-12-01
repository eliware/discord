import { REST } from "@discordjs/rest";
import { Routes } from "discord.js";

const createCommandRequestClient = ({ clientId, token, restClass = REST, routes = Routes }) => {
  const rest = new restClass({ version: "10" }).setToken(token);
  const commandRoute = routes.applicationCommands(clientId);
  return {
    rest,
    commandRoute,
    applicationCommandRoute: (commandId) => routes.applicationCommand(clientId, commandId),
  };
};

export default createCommandRequestClient;
