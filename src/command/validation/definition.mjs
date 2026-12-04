import validateCommandObject from "./object.mjs";
import validateCommandName from "../collection/name-validation.mjs";
import validateCommandDescription from "./description.mjs";

const validateDefinitionPolicy = (definition) => {
  const objectError = validateCommandObject(definition);
  if (objectError) return objectError;
  return validateCommandName(definition.name) ?? validateCommandDescription(definition.description);
};

export default validateDefinitionPolicy;
