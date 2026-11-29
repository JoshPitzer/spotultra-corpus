import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

function cardFile(operation, card, markdown) {
  return `${operation.plane}/${operation.id}/${card}${markdown.extension}`;
}

export function readCard(root, operation, card, markdown) {
  const file = cardFile(operation, card, markdown);
  const full = path.join(root, file);
  if (!existsSync(full)) return null;
  const lines = readFileSync(full, "utf8").split("\n");
  return { file, operation, card, lines, bodyStart: bodyStart(lines, markdown) };
}

function bodyStart(lines, markdown) {
  if (lines[0] !== markdown.front_matter) return 0;
  const end = lines.indexOf(markdown.front_matter, 1);
  return end < 0 ? 0 : end + 1;
}
