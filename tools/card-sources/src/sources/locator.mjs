export function locator(trail, policy, identifier) {
  return trail.map((key, index) => segment(trail, key, index, policy, identifier)).join("");
}

function segment(trail, key, index, policy, identifier) {
  if (typeof key === "number") return `[${key}]`;
  if (index === 0) return key;
  if (index === policy.bracket_depth || (trail[0] === policy.paths && index === policy.paths_bracket_depth)) return `[${JSON.stringify(key)}]`;
  return identifier.test(key) ? `.${key}` : `[${JSON.stringify(key)}]`;
}
