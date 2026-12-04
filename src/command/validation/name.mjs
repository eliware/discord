import hasValidCommandNameCharacters from "./name/characters.mjs";
import isLowercaseCommandName from "./name/case-policy.mjs";

const validateCommandName = (name) => {
  if (!hasValidCommandNameCharacters(name) || !isLowercaseCommandName(name)) {
    return "name must use 1-32 valid Discord command characters";
  }
  return null;
};

export default validateCommandName;
