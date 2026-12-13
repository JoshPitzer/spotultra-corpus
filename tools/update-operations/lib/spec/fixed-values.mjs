export function fixedQueryValues(pathKey, flagNames) {
  const query = pathKey.split("?")[1];
  if (!query) return [];
  return query
    .split("&")
    .filter((pair) => pair.includes("="))
    .map((pair) => [pair.slice(0, pair.indexOf("=")), pair.slice(pair.indexOf("=") + 1)])
    .filter(([name]) => !flagNames.includes(name));
}

export function fixQueryValues(operation, pathKey, rules) {
  const fixed = rules.fixedQueryValues;
  if (!fixed) return operation;
  for (const [name, value] of fixedQueryValues(pathKey, rules.flagParameters)) {
    const parameter = (operation.parameters ?? []).find((candidate) => candidate?.in === fixed.location && candidate.name === name);
    if (!parameter) continue;
    for (const key of fixed.droppedKeys) delete parameter[key];
    parameter[fixed.annotation] = value;
  }
  return operation;
}
