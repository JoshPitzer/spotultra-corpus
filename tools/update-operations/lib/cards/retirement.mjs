import { fill } from "../template.mjs";
import { longDate } from "./dates.mjs";
import { heading } from "./front-matter.mjs";
import { joinList } from "./replacements.mjs";

function replacementList(replacements, statement) {
  return joinList(replacements.map((entry) => fill(entry.when === undefined ? statement.replacement : statement.conditional, entry)), statement);
}

function statementOf(facts, rules) {
  const { statement } = rules;
  const values = { date: facts.date, reason: facts.reason, replacements: facts.replaced ? replacementList(facts.replacements, statement) : "" };
  if (facts.replaced) return fill(facts.date ? statement.replacedDated : statement.replaced, values);
  return fill(facts.date ? statement.unreplacedDated : statement.unreplaced, values);
}

function confusionsOf(facts, rules) {
  if (!facts.replaced) return fill(rules.noConfusion, { reason: facts.reason });
  return facts.replacements.map((entry) => fill(rules.confusion, { ...entry, when: entry.when ?? rules.defaultWhen })).join("\n\n");
}

export function retirementValues({ facts, frontMatter, specSource, config }) {
  const rules = config.retirement;
  const cards = config.cards;
  const date = facts.removedOn === null ? null : longDate(facts.removedOn, cards.dates);
  const dated = { ...facts, date };
  return {
    operationLine: fill(cards.operationLine, { method: frontMatter.method, path: frontMatter.path, plane: frontMatter.plane, host: frontMatter.host }),
    statement: statementOf(dated, rules),
    useCase: rules.useCase[facts.replaced ? "replaced" : "unreplaced"],
    confusions: confusionsOf(facts, rules),
    specSource,
    evidence: facts.evidence,
    removedOn: date ?? rules.evidence.unknownDate,
    lastPublished: cards.scaffoldMarker,
    replacedBy: facts.replaced ? fill(rules.evidence.replaced, { replacements: replacementList(facts.replacements, rules.statement) }) : fill(rules.evidence.unreplaced, { reason: facts.reason }),
  };
}

export function retiredBody(card, contract, values, config) {
  const sections = config.retirement.sections[card].map((section) => fill(section, values));
  return `\n${[heading(contract, config.cards), ...sections].join("\n\n")}\n`;
}
