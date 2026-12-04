import hasValidCommandNameCharacters from "./name/characters.mjs";
import isLowercaseCommandName from "./name/case-policy.mjs";
import isValidCommandNamePolicy from "./name/policy.mjs";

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
