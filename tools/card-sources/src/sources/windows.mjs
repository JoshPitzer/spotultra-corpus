import { hash } from "../text/hash.mjs";
import { windows } from "../text/tokens.mjs";

export function windowSet(texts, size) {
  const set = new Set();
  for (const text of texts) for (const window of windows(text.trim().split(" ").filter(Boolean), size)) set.add(hash(window.join(" ")));
  return set;
}

export function hasWindowIn(parts, size, included, excluded) {
  return parts.some((part) => windows(part, size).some((window) => {
    const key = hash(window.join(" "));
    return included.has(key) && !excluded.has(key);
  }));
}
