import hasValidAsciiNameCharacters from "./ascii-characters.mjs";
import resolveCommandNameScript from "./scripts.mjs";

const hasValidScriptNameCharacters = (name) => {
  let precedingScript;
  for (const character of Array.from(name)) {
    if (hasValidAsciiNameCharacters(character)) {
      precedingScript = undefined;
      continue;
    }
    const script = resolveCommandNameScript(character, precedingScript);
    if (!script) return false;
    precedingScript = script;
  }
  return true;
};

export default hasValidScriptNameCharacters;
