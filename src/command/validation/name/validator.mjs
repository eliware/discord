import hasValidCommandNameCharacters from "./characters.mjs";
import isLowercaseCommandName from "./case-policy.mjs";
import isValidCommandNamePolicy from "./policy.mjs";

const validateChatInputCommandName = (name) => {
  if (
    !isValidCommandNamePolicy(name) ||
    !hasValidCommandNameCharacters(name) ||
    !isLowercaseCommandName(name)
  ) {
    return "name must use 1-32 valid Discord command characters";
  }
  return null;
};

export default validateChatInputCommandName;
