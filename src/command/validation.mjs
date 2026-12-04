import validateDefinitionPolicy from "./validation/definition.mjs";

const validateCommandDefinition = (definition) => validateDefinitionPolicy(definition);

export default validateCommandDefinition;
