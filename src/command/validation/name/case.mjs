const isLowercaseCommandName = (name) => typeof name === "string" && name === name.toLowerCase();

export default isLowercaseCommandName;
