const commandNamePattern = /^[-_\u02BC\p{Ll}\p{N}\p{sc=Deva}\p{sc=Thai}]{1,32}$/u;

const hasValidCommandNameCharacters = (name) =>
  typeof name === "string" && commandNamePattern.test(name);

export default hasValidCommandNameCharacters;
