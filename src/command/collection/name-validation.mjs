import hasValidCommandNameCharacters from "../validation/name/characters.mjs";
import isLowercaseCommandName from "../validation/name/case-policy.mjs";
import isValidCommandNamePolicy from "../validation/name/policy.mjs";

const validateCommandName = (name) => {
  if (
    !isValidCommandNamePolicy(name) ||
    !hasValidCommandNameCharacters(name) ||
    !isLowercaseCommandName(name)
  ) {
    return "name must use 1-32 valid Discord command characters";
  }
  return null;
};

export default validateCommandName;
