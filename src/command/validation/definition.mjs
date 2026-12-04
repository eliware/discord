import { ApplicationCommandType } from "discord.js";
import validateCommandObject from "./object.mjs";
import validateChatInputCommandName from "./chat-input-name.mjs";
import validateCommandDescription from "./description.mjs";

const validateDefinitionPolicy = (definition) => {
  const objectError = validateCommandObject(definition);
  if (objectError) return objectError;
  if (definition.type !== undefined && definition.type !== ApplicationCommandType.ChatInput) {
    return "only chat input commands are supported";
  }
  return (
    validateChatInputCommandName(definition.name) ??
    validateCommandDescription(definition.description)
  );
};

export default validateDefinitionPolicy;
