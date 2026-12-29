import { documentSyntax } from "../config/policy.mjs";

export function marked(name, required) {
  return required ? `${name}!` : name;
}

export function unmarked(entry) {
  return entry.replace(/!$/, "");
}

export function parameterSignature(location, name, required) {
  const normalized = location === documentSyntax.header ? name.toLowerCase() : name;
  return marked(`${location}:${normalized}`, required);
}
