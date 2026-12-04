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
    precedingScript = script;
  }
  return true;
};

export default hasValidScriptSequence;
