import hasValidAsciiNameCharacters from "./ascii-characters.mjs";
import hasValidScriptNameCharacters from "./script-characters.mjs";

const hasValidCommandNameCharacters = (name) => {
  return Array.from(name).every(hasValidAsciiNameCharacters) || hasValidScriptNameCharacters(name);
};

export default hasValidCommandNameCharacters;
