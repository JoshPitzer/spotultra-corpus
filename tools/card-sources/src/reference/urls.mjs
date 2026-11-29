import { readCard } from "../corpus/cards.mjs";
import { urlsIn } from "../passages/attribution.mjs";

export function citedReferenceUrls(root, operations, config) {
  const urls = new Set();
  for (const operation of operations) {
    for (const card of config.cards) {
      const read = readCard(root, operation, card, config.markdown);
      if (!read) continue;
      for (const line of read.lines) {
        const prefix = config.markdown.subsection + " ";
        const heading = line.startsWith(prefix) && line.slice(prefix.length);
        if (heading && config.patterns.reference.test(heading)) urls.add(heading);
        for (const url of urlsIn(line, config.patterns)) if (config.patterns.reference.test(url)) urls.add(url);
      }
    }
  }
  return [...urls].sort();
}
