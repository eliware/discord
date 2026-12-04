import hasValidAsciiNameCharacters from "./ascii-characters.mjs";
import hasValidScriptNameCharacters from "./script-characters.mjs";

const hasValidCommandNameCharacters = (name) => {
  if (typeof name !== "string") return false;
  const characters = Array.from(name);
  if (characters.length < 1 || characters.length > 32) return false;
  return characters.every(hasValidAsciiNameCharacters) || hasValidScriptNameCharacters(name);
};

export default hasValidCommandNameCharacters;
