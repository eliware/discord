import { REST } from "@discordjs/rest";

const createPurgeClient = ({ token }) => new REST({ version: "10" }).setToken(token);

export default createPurgeClient;
