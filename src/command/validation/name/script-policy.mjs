import resolveCommandNameScript from "./scripts.mjs";

const hasValidScriptSequence = (characters, isAsciiCharacter) => {
  let precedingScript;
  for (const character of characters) {
    if (isAsciiCharacter(character)) {
      precedingScript = undefined;
      continue;
    }
    const script = resolveCommandNameScript(character, precedingScript);
    if (!script) return false;
    precedingScript = /\p{L}/u.test(character) ? script : undefined;
  }
  return true;
};

export default hasValidScriptSequence;
