import resolveCommandNameScript from "./scripts.mjs";

const lowercaseLetterPattern = /^[a-z]$/u;
const numberPattern = /^[0-9]$/u;
const punctuationPattern = /^[-_\u02BC]$/u;

const hasValidAsciiNameCharacters = (character) =>
  lowercaseLetterPattern.test(character) ||
  numberPattern.test(character) ||
  punctuationPattern.test(character);

const hasValidCommandNameCharacters = (name) => {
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

export default hasValidCommandNameCharacters;
