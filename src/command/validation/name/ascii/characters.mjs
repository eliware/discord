const lowercaseLetterPattern = /^[a-z]$/u;
const numberPattern = /^[0-9]$/u;
const punctuationPattern = /^[-_\u02BC]$/u;

const hasValidAsciiNameCharacters = (character) =>
  lowercaseLetterPattern.test(character) ||
  numberPattern.test(character) ||
  punctuationPattern.test(character);

export default hasValidAsciiNameCharacters;
