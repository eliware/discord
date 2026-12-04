const devanagariLetterPattern = /^(?=\p{L}$)\p{sc=Deva}$/u;
const thaiLetterPattern = /^(?=\p{L}$)\p{sc=Thai}$/u;
const devanagariMarkPattern = /^(?=\p{M}$)\p{sc=Deva}$/u;
const thaiMarkPattern = /^(?=\p{M}$)\p{sc=Thai}$/u;

const resolveCommandNameScript = (character, precedingScript) => {
  if (devanagariLetterPattern.test(character)) return "Deva";
  if (thaiLetterPattern.test(character)) return "Thai";
  if (devanagariMarkPattern.test(character) && precedingScript === "Deva") return "Deva";
  if (thaiMarkPattern.test(character) && precedingScript === "Thai") return "Thai";
  return undefined;
};

export default resolveCommandNameScript;
