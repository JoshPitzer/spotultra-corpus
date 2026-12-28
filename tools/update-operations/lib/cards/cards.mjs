import diagnostics from "../diagnostics.json" with { type: "json" };
import path from "node:path";
import { fill } from "../template.mjs";
import { cardPath, frontMatter, heading, readFrontMatter } from "./front-matter.mjs";

function operationLine(contract, flags, rules) {
  return fill(rules.operationLine, { method: contract.method, path: cardPath(contract, flags), plane: contract.plane, host: contract.host });
}

function scaffoldBody(contract, card, flags, rules) {
  const sections = rules.headings[card].map((title) => `${title}\n\n${title === rules.operationHeading ? operationLine(contract, flags, rules) : rules.scaffoldMarker}`);
  return [heading(contract, rules), ...sections].join("\n\n");
}

function refreshBody(body, contract, flags, card, rules) {
  const titled = body.replace(/^# .*$/m, () => heading(contract, rules));
  if (card !== rules.operationCard) return titled;
  return titled.replace(new RegExp(`(${rules.operationHeading}\\n\\n)[^\\n]*`), (match, lead) => `${lead}${operationLine(contract, flags, rules)}`);
}

function keptFrontMatter(values, rules) {
  return Object.fromEntries(rules.optionalFrontMatter.filter((key) => values[key] !== undefined).map((key) => [key, values[key]]));
}

export function cardFile(folder, card, rules) {
  return path.join(folder, `${card}${rules.extension}`);
}

export function writeCards({ folder, contract, capability, flags, evidence, cards, rules, contractRules, written }) {
  const outcome = { scaffolded: [], refreshed: [] };
  for (const card of cards) {
    const file = cardFile(folder, card, rules);
    const original = written.read(file);
    const parsed = original === null ? null : readFrontMatter(original);
    if (original !== null && !parsed) throw new Error(fill(diagnostics.frontMatter, { file }));
    const head = frontMatter({ contract, capability, flags, document: card, contractRules, keys: rules.frontMatter, kept: keptFrontMatter(parsed?.values ?? {}, rules) });
    if (original === null) {
      const body = card === rules.evidenceCard ? `${heading(contract, rules)}\n\n${evidence}` : scaffoldBody(contract, card, flags, rules);
      written.text(file, `${head}\n\n${body}\n`);
      outcome.scaffolded.push(card);
      continue;
    }
    const next = `${head}\n${refreshBody(parsed.body, contract, flags, card, rules)}`;
    written.text(file, next);
    if (next !== original) outcome.refreshed.push(card);
  }
  return outcome;
}

export function capabilityOf(folder, rules, written) {
  const text = written.read(cardFile(folder, rules.operationCard, rules));
  return text === null ? null : readFrontMatter(text)?.values.capability ?? null;
}
