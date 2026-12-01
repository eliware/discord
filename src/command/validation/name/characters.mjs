const lowercaseLetterPattern = /^\p{Ll}$/u;
const numberPattern = /^\p{N}$/u;
const punctuationPattern = /^[-_\u02BC]$/u;
const devanagariLetterPattern = /^(?=\p{L}$)\p{sc=Deva}$/u;
const thaiLetterPattern = /^(?=\p{L}$)\p{sc=Thai}$/u;
const devanagariMarkPattern = /^(?=\p{M}$)\p{sc=Deva}$/u;
const thaiMarkPattern = /^(?=\p{M}$)\p{sc=Thai}$/u;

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
    if (devanagariLetterPattern.test(character)) {
      precedingScript = "Deva";
      continue;
    }
    if (thaiLetterPattern.test(character)) {
      precedingScript = "Thai";
      continue;
    }
    if (devanagariMarkPattern.test(character) && precedingScript === "Deva") continue;
    if (thaiMarkPattern.test(character) && precedingScript === "Thai") continue;
    return false;
  }
  return true;
};

export default hasValidCommandNameCharacters;
