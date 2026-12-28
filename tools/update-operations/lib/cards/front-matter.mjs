import { fill } from "../template.mjs";

export function isWrite(contract, rules) {
  if (contract.effect !== undefined) return contract.effect !== rules.vocabulary.readEffect;
  return !rules.readMethods.includes(contract.method);
}

export function cardPath(contract, flags) {
  const query = Object.entries(flags).map(([name, value]) => `${name}=${value}`).join("&");
  return query ? `${contract.path}?${query}` : contract.path;
}

export function frontMatter({ contract, capability, flags, document, contractRules, keys, kept = {} }) {
  const values = {
    plane: contract.plane,
    spotultra_id: JSON.stringify(contract.spotultra_id),
    operation_id: contract.operation,
    capability,
    method: contract.method,
    path: cardPath(contract, flags),
    host: contract.host,
    is_write: String(isWrite(contract, contractRules)),
    document,
    ...kept,
  };
  return ["---", ...[...keys, ...Object.keys(kept)].map((key) => `${key}: ${values[key]}`), "---"].join("\n");
}

export function readFrontMatter(text) {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(text);
  if (!match) return null;
  const values = {};
  for (const line of match[1].split("\n")) {
    const at = line.indexOf(": ");
    if (at > 0) values[line.slice(0, at)] = line.slice(at + 2);
  }
  return { values, body: text.slice(match[0].length) };
}

export function heading(contract, rules) {
  return fill(rules.title, { plane: contract.plane, id: contract.spotultra_id, operation: contract.operation });
}
