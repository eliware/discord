import resolveCommandNameScript from "./scripts.mjs";

const lowercaseLetterPattern = /^[a-z]$/u;
const numberPattern = /^[0-9]$/u;
const punctuationPattern = /^[-_\u02BC]$/u;

const hasValidCommandNameCharacters = (name) => {
  if (typeof name !== "string") return false;
  const characters = Array.from(name);
  if (characters.length < 1 || characters.length > 32) return false;

  let precedingScript;
  for (const character of characters) {
    if (
      lowercaseLetterPattern.test(character) ||
      numberPattern.test(character) ||
      punctuationPattern.test(character)
    ) {
      precedingScript = undefined;
      continue;
    }
    const script = resolveCommandNameScript(character, precedingScript);
    if (!script) return false;
    precedingScript = script;
  }
  return true;
};

export default hasValidCommandNameCharacters;
