import hasValidScriptSequence from "./script-policy.mjs";

const lowercaseLetterPattern = /^[a-z]$/u;
const numberPattern = /^[0-9]$/u;
const punctuationPattern = /^[-_\u02BC]$/u;

const hasValidAsciiNameCharacters = (character) =>
  lowercaseLetterPattern.test(character) ||
  numberPattern.test(character) ||
  punctuationPattern.test(character);

const hasValidCommandNameCharacters = (name) => {
  const characters = Array.from(name);
  return (
    characters.every(hasValidAsciiNameCharacters) ||
    hasValidScriptSequence(characters, hasValidAsciiNameCharacters)
  );
};

export default hasValidCommandNameCharacters;
