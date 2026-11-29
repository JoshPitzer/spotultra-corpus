export function flagsOfKey(pathKey, flagNames) {
  const query = pathKey.split("?")[1];
  if (!query) return {};
  return Object.fromEntries(query.split("&").map((pair) => pair.split("=")).filter(([name]) => flagNames.includes(name)));
}
