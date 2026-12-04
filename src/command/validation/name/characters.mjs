import hasValidAsciiNameCharacters from "./ascii-characters.mjs";
import hasValidScriptSequence from "./script-policy.mjs";

const hasValidCommandNameCharacters = (name) => {
  const characters = Array.from(name);
  return (
    characters.every(hasValidAsciiNameCharacters) ||
    hasValidScriptSequence(characters, hasValidAsciiNameCharacters)
  );
};

export default hasValidCommandNameCharacters;
