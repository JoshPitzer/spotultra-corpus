import path from "node:path";
import { readJson, readText } from "../files.mjs";

export function pendingCards({ root, config }) {
  const index = readJson(path.join(root, config.corpus.index));
  const pending = [];
  for (const [plane, operations] of Object.entries(index.ids)) {
    for (const id of Object.keys(operations)) {
      for (const card of config.corpus.cards) {
        const relative = `${plane}/${id}/${card}${config.cards.extension}`;
        if (readText(path.join(root, relative)).includes(config.cards.scaffoldMarker)) pending.push(relative);
      }
    }
  }
  return { pending };
}
