import { ApplicationCommandType } from "discord.js";

const validateCommandType = (type) =>
  type !== undefined && type !== ApplicationCommandType.ChatInput
    ? "only chat input commands are supported"
    : null;

export default validateCommandType;
