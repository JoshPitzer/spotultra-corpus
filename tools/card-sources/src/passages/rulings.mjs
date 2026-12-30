import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { attributionOf } from "./attribution.mjs";
import { findQuotes } from "./quotes.mjs";

function texts(value, fields, at, found) {
  if (Array.isArray(value)) value.forEach((entry, index) => texts(entry, fields, `${at}[${index}]`, found));
  else if (value !== null && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      if (fields.includes(key) && typeof entry === "string") found.push({ text: entry, at: `${at}.${key}` });
      else texts(entry, fields, `${at}.${key}`, found);
    }
  }
  return found;
}

export function rulingPassages(root, config) {
  const { files, fields } = config.rulings;
  return files.filter((file) => existsSync(path.join(root, file))).flatMap((file) => {
    const document = JSON.parse(readFileSync(path.join(root, file), "utf8"));
    return texts(document, fields, "", []).flatMap(({ text, at }) => {
      const attribution = attributionOf({}, text, config);
      return findQuotes(text, config.quote_pairs, config.quote_min_words, config.patterns.inlineCode).map((quote) => ({ file, line: at, kind: config.vocabulary.kind.quote, text: quote.text, attribution }));
    });
  });
}
