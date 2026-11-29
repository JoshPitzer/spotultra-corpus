import { writeFileSync } from "node:fs";
import path from "node:path";
import { readCard } from "../corpus/cards.mjs";
import { assertClean } from "../corpus/git.mjs";
import { readOperations } from "../corpus/operations.mjs";
import { selectOperations } from "../corpus/select.mjs";
import { specCache } from "../context.mjs";
import { operationPassages } from "../passages/operation.mjs";
import { rewriteSection } from "../rewrite/card.mjs";
import { planMoves } from "../rewrite/plan.mjs";
import { loadSources } from "../sources/load.mjs";

export function attribute(options, config) {
  assertClean(options.corpus, config);
  const all = readOperations(options.corpus, config);
  const operations = selectOperations(all, options.operations, config);
  const specAt = specCache(options.corpus, config);
  const sources = loadSources(options, config, [...new Set(all.map((operation) => operation.spec))].map(specAt));
  const files = operations.map((operation) => attributeOperation(options.corpus, operation, specAt, sources, config)).filter(Boolean);
  return {
    operations: operations.length,
    files: files.length,
    units: files.reduce((total, file) => total + file.units, 0),
    passages: files.reduce((total, file) => total + file.passages, 0),
    changed: files,
  };
}

function attributeOperation(root, operation, specAt, sources, config) {
  const passages = operationPassages(root, operation, specAt, sources, config).filter((passage) => passage.card === config.evidence_card);
  const moves = planMoves(passages, config);
  if (moves.length === 0) return null;
  const card = readCard(root, operation, config.evidence_card, config.markdown);
  const before = card.lines.join("\n");
  const after = rewriteSection(card, moves, config).join("\n");
  if (after === before) return null;
  writeFileSync(path.join(root, card.file), after);
  return { file: card.file, units: moves.length, passages: moves.reduce((total, move) => total + move.group.filter((passage) => passage.kind !== config.vocabulary.kind.statement || passage.verdict.locators).length, 0) };
}
