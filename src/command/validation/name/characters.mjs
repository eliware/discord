import hasValidAsciiNameCharacters from "./ascii/characters.mjs";
import hasValidAsciiName from "./ascii/policy.mjs";
import hasValidScriptSequence from "./script-policy.mjs";

const hasValidCommandNameCharacters = (name) => {
  const characters = Array.from(name);
  return (
    hasValidAsciiName(characters, hasValidAsciiNameCharacters) ||
    hasValidScriptSequence(characters, hasValidAsciiNameCharacters)
  );
};

export default hasValidCommandNameCharacters;
