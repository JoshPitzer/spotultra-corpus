import { documentSyntax } from "../config/policy.mjs";

export function parameterSignature(location, name, required) {
  const normalized = location === documentSyntax.header ? name.toLowerCase() : name;
  return `${location}:${normalized}${required ? "!" : ""}`;
}
