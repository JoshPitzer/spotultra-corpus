import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fill } from "../../../shared/template.mjs";
import { loadConfig } from "../config.mjs";
import { contains, joined, tokens } from "../text/tokens.mjs";

export function loadDocumentation(directory, root, patterns, config = loadConfig()) {
  const documents = markdownFiles(path.join(directory, root), config.markdown.extension)
    .map((file) => ({ path: path.relative(directory, file).split(path.sep).join("/"), text: joined(tokens(body(readFileSync(file, "utf8"), config.markdown.front_matter), patterns)) }))
    .sort((a, b) => (a.path < b.path ? -1 : 1));
  return { documents, index: invert(documents) };
}

function markdownFiles(folder, extension) {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) return markdownFiles(full, extension);
    return entry.name.endsWith(extension) ? [full] : [];
  });
}

function body(text, marker) {
  const end = text.startsWith(marker + "\n") ? text.indexOf("\n" + marker, marker.length + 1) : -1;
  return end < 0 ? text : text.slice(end + marker.length + 1);
}

function invert(documents) {
  const index = new Map();
  documents.forEach((document, position) => {
    for (const token of new Set(document.text.trim().split(" "))) {
      if (!index.has(token)) index.set(token, []);
      index.get(token).push(position);
    }
  });
  return index;
}

export function documentForUrl(documentation, url, patterns, root, config = loadConfig()) {
  const relative = patterns.pagePath.map((pattern) => pattern.exec(url)?.[1]).find(Boolean);
  if (!relative) return null;
  const candidates = config.documentation.page_stems.map((stem) => root + "/" + fill(stem, { relative }) + config.markdown.extension);
  return documentation.documents.find((document) => candidates.includes(document.path)) ?? null;
}

export function findInDocument(document, parts) {
  return parts.every((part) => contains(document.text, part)) ? document.path : null;
}

export function documentationUrl(document, config) {
  return config.documentation.url.replace("{commit}", config.documentation.commit).replace("{path}", document);
}

export function findInDocumentation(documentation, parts) {
  const words = parts.flat();
  if (words.length === 0) return null;
  const rarest = words.map((word) => documentation.index.get(word) ?? []).sort((a, b) => a.length - b.length)[0];
  const found = rarest.find((position) => parts.every((part) => contains(documentation.documents[position].text, part)));
  return found === undefined ? null : documentation.documents[found].path;
}
