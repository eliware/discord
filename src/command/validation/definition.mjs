import validateCommandType from "./type.mjs";
import validateCommandObject from "./object.mjs";
import validateChatInputCommandName from "./name/validator.mjs";
import validateCommandDescription from "./description.mjs";

const validateDefinitionPolicy = (definition) => {
  const objectError = validateCommandObject(definition);
  if (objectError) return objectError;
  const typeError = validateCommandType(definition.type);
  if (typeError) return typeError;
  return (
    validateChatInputCommandName(definition.name) ??
    validateCommandDescription(definition.description)
  );
};

export default validateDefinitionPolicy;
