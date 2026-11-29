import { readFileSync } from "node:fs";
import { joined, tokens, windows } from "../text/tokens.mjs";
import { windowSet } from "./windows.mjs";

export function loadReference(file, patterns, size) {
  const entries = Object.entries(JSON.parse(readFileSync(file, "utf8"))).map(([url, text]) => [url, joined(tokens(text, patterns))]);
  return { pages: new Map(entries), windows: windowSet(entries.map(([, text]) => text), size) };
}

export function sharesReferenceText(page, parts, spec, size) {
  return parts.some((part) => windows(part, size).some((window) => page.includes(joined(window)) && !spec.includes(joined(window))));
}

export function containedInReference(page, parts) {
  return parts.length > 0 && parts.every((part) => page.includes(joined(part)));
}
