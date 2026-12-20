import { createHash } from "node:crypto";
import { publishedLabel, recordKind, rulingBasis } from "./published-labels.mjs";
import { inputsOf } from "./contract.mjs";
import { fill } from "../shared/template.mjs";
import { copy } from "./files.mjs";
import { ARRAY, CONFIG, DOT, PARAMETERS } from "./settings.mjs";
import { locateInput } from "./source-specs.mjs";

const { source_default: SOURCE_DEFAULT, omission_evidence_empty: EVIDENCE_EMPTY } = CONFIG.attribution.basis;
const { member_mention: MENTION, review_digest: REVIEW_DIGEST } = CONFIG.omissions;
const INPUT_WORD = new RegExp(CONFIG.prose.input_word, "g");
const BLOCK = new RegExp(CONFIG.omissions.block_boundary);
const SENTENCE = new RegExp(CONFIG.prose.sentence_boundary);
const FRONT_MATTER = new RegExp(CONFIG.omissions.front_matter);
const QUOTED = new RegExp(CONFIG.prose.quoted_member, "g");
const REVIEWED_GROUPS = ["omissions", "list_reach"];
const literal = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const ROOT = CONFIG.addresses.root_member;
const TRAILING_ARRAYS = new RegExp(`(?:${literal(ARRAY)})+$`);
const flat = (text) => text.replace(/\s+/g, " ").trim();
const stated = (text) => typeof text === "string" && text.trim().length > 0;
const evidenced = (statement) => !Object.hasOwn(statement, "documented");
const defaultEvidence = (value) => fill(CONFIG.omissions.default_evidence, { value: JSON.stringify(value) });

export const takesOmission = (record) => !record.required && record.kind !== recordKind("record_runtime");

const sentencesOf = (text) => text.split(BLOCK).flatMap((block) => block.split(SENTENCE)).map((sentence) => sentence.trim()).filter(Boolean);

const cardText = (card) => card.replace(FRONT_MATTER, "");

function enclosingOf(input) {
  if (input.section !== "body") return [];
  const parts = input.name.split(DOT);
  const names = parts.slice(0, -1).map((part, index) => [...parts.slice(0, index), part.replace(TRAILING_ARRAYS, "")].join(DOT));
  return parts[0].replaceAll(ARRAY, "") === ROOT ? names : [ROOT, ...names];
}

const levelsOf = (input) => input.name.replaceAll(ARRAY, "").split(DOT).map((_, index, parts) => parts.slice(0, index + 1)).filter((parts) => parts.join(DOT) !== ROOT);

function mentionPattern(parts) {
  const separator = literal(DOT);
  const qualifiers = parts.slice(0, -1).reduce((inner, name) => `(?:${inner}${literal(name)}${separator})?`, "");
  return new RegExp(`(?<!${MENTION.identifier}|${separator})${qualifiers}${literal(parts.at(-1))}(?!${MENTION.identifier}|${separator}${MENTION.identifier})`, `g${MENTION.flags}`);
}

function namedIn(sentence, patterns) {
  const spans = [...sentence.matchAll(QUOTED)].map((span) => ({ start: span.index, end: span.index + span[0].length, text: span[1] }));
  const named = new Set();
  for (const [level, pattern] of patterns) {
    const names = [...sentence.matchAll(pattern)].some((match) => {
      const span = spans.find((entry) => entry.start < match.index && match.index < entry.end);
      return span === undefined || span.text === match[0];
    });
    if (names) named.add(level);
  }
  return named;
}

export function omissionBundles(spec, card, inputs) {
  const patterns = new Map(inputs.flatMap(levelsOf).map((parts) => [parts.join(DOT), parts]));
  for (const [level, parts] of patterns) patterns.set(level, mentionPattern(parts));
  const [operation, evidenceCard] = [spec?.operation.description ?? "", cardText(card)]
    .map((text) => sentencesOf(text).map((sentence) => ({ sentence, named: namedIn(sentence, patterns) })));
  return (input, located) => {
    const levels = levelsOf(input).map((parts) => parts.join(DOT));
    const naming = (sentences) => sentences.filter(({ named }) => levels.some((level) => named.has(level))).map(({ sentence }) => sentence);
    return {
      description: stated(located?.description) ? located.description : null,
      enum_values: (located?.values ?? []).map((entry) => ({ value: entry.value, description: entry.description })),
      enclosing_descriptions: enclosingOf(input).map((name) => ({ member: `${input.section}:${name}`, description: locateInput(spec, { section: input.section, name })?.description }))
        .filter((entry) => stated(entry.description)),
      operation_sentences: naming(operation),
      card_sentences: naming(evidenceCard),
    };
  };
}

export const bundleDigest = (bundle) => createHash(REVIEW_DIGEST.algorithm).update(JSON.stringify(bundle)).digest("hex");

export const emptyBundle = (bundle) => bundle.description === null && [bundle.enum_values, bundle.enclosing_descriptions, bundle.operation_sentences, bundle.card_sentences].every((entries) => entries.length === 0);

function evidenceTexts(spec, card, bundle) {
  return [bundle.description, ...bundle.enum_values.map((entry) => entry.description), ...bundle.enclosing_descriptions.map((entry) => entry.description), spec?.operation.description, cardText(card)].filter((text) => typeof text === "string");
}

export const reviewDigests = (rulings) => Object.fromEntries(REVIEWED_GROUPS.map((group) => [group, Object.fromEntries(rulings[group].map((row) => [row.id, row.digests]))]));

export function attachOmissions(corpus, rulings, documents, specs) {
  const failures = [];
  const failure = (op, member, code, detail) => failures.push({ op, member, code, ...(detail === undefined ? {} : { detail }) });
  const reachRulings = new Map(rulings.list_reach.map((row) => [rulingBasis(row.id), row]));
  for (const group of REVIEWED_GROUPS) for (const row of rulings[group]) row.digests = {};
  for (const row of rulings.omissions) {
    for (const key of row.operations) {
      const record = documents.get(key)?.members.find((entry) => entry.member === row.member);
      if (record === undefined || !takesOmission(record)) failure(key, row.member, "omission_ruling_member_invalid", row.id);
    }
  }
  for (const [key, document] of documents) {
    const inputs = inputsOf(corpus.operations.get(key).contract);
    const spec = specs.get(key);
    const card = corpus.operations.get(key).evidenceCard;
    const bundleOf = omissionBundles(spec, card, inputs);
    const reach = (document.lists ?? []).flatMap((list) => list.reach ?? []);
    document.members.forEach((record, index) => {
      if (!takesOmission(record)) return;
      const located = locateInput(spec, inputs[index]);
      const ruled = rulings.omissions.find((row) => row.member === record.member && row.operations.includes(key));
      const reached = reach.find((entry) => entry.input === record.member && reachRulings.has(entry.basis));
      if (ruled !== undefined || reached !== undefined) {
        const row = ruled ?? reachRulings.get(reached.basis);
        if (ruled !== undefined) ruled.used += 1;
        const bundle = bundleOf(inputs[index], located);
        row.digests[key] = bundleDigest(bundle);
        if (row.reviewed[key] !== row.digests[key]) {
          failure(key, record.member, "omission_review_stale", { basis: rulingBasis(row.id), recorded: row.reviewed[key] ?? null, now: row.digests[key] });
        }
        if (row.evidence !== undefined && !evidenceTexts(spec, card, bundle).some((text) => flat(text).includes(flat(row.evidence)))) {
          failure(key, record.member, "omission_evidence_not_found", { basis: rulingBasis(row.id), evidence: row.evidence, description: located?.description ?? null });
        }
        const statement = ruled !== undefined ? copy(ruled.if_omitted) : { value: copy(reached.default) };
        record.if_omitted = { ...statement, basis: rulingBasis(row.id), ...(evidenced(statement) ? { evidence: row.evidence } : {}) };
        return;
      }
      if (located === undefined) return failure(key, record.member, "omission_not_located");
      if (Object.hasOwn(located, "default")) {
        record.if_omitted = { value: copy(located.default), basis: SOURCE_DEFAULT, evidence: defaultEvidence(located.default) };
        return;
      }
      const bundle = bundleOf(inputs[index], located);
      if (!emptyBundle(bundle)) return failure(key, record.member, "omission_unreviewed", { digest: bundleDigest(bundle), bundle });
      record.if_omitted = { documented: publishedLabel("omission_documented"), basis: EVIDENCE_EMPTY };
    });
  }
  for (const row of rulings.list_reach) {
    for (const [key, recorded] of Object.entries(row.reviewed)) {
      if (!Object.hasOwn(row.digests, key)) failure(key, row.input, "omission_review_stale", { basis: rulingBasis(row.id), recorded, now: null });
    }
  }
  return failures;
}

const JSON_TYPES = {
  string: (value) => typeof value === "string",
  integer: (value) => Number.isSafeInteger(value),
  number: (value) => typeof value === "number" && Number.isFinite(value),
  boolean: (value) => typeof value === "boolean",
  object: (value) => value !== null && typeof value === "object" && !Array.isArray(value),
};

function fitsContract(corpus, descriptor, value) {
  if (descriptor.type === "array") return Array.isArray(value) && value.every((element) => fitsContract(corpus, descriptor.items ?? {}, element));
  if (!Object.hasOwn(JSON_TYPES, descriptor.type) || !JSON_TYPES[descriptor.type](value)) return false;
  if (descriptor.enum_ref !== undefined && !(corpus.enumKnownValues.get(descriptor.enum_ref) ?? []).includes(value)) return false;
  if (descriptor.fixed_value !== undefined && descriptor.fixed_value !== value) return false;
  return (descriptor.minimum === undefined || value >= descriptor.minimum) && (descriptor.maximum === undefined || value <= descriptor.maximum);
}

export function omissionProblems(corpus, rulings, documents, problem) {
  const reported = new Set((documents.omission_failures ?? []).map((entry) => `${entry.op} ${entry.member}`));
  const ruled = new Map([...rulings.omissions, ...rulings.list_reach].map((row) => [rulingBasis(row.id), row]));
  const queryNames = new Set([...corpus.live.values()].flatMap((op) => (op.contract[PARAMETERS.query]?.members ?? []).map((member) => member.name)));
  for (const [key, document] of documents) {
    const contract = corpus.operations.get(key).contract;
    const inputs = inputsOf(contract);
    const members = new Set(document.members.map((record) => record.member));
    document.members.forEach((record, index) => {
      const statement = record.if_omitted;
      if (!takesOmission(record)) {
        if (statement !== undefined) problem(key, record.member, "omission_on_required");
        return;
      }
      if (statement === undefined) {
        if (!reported.has(`${key} ${record.member}`)) problem(key, record.member, "omission_missing");
        return;
      }
      const row = ruled.get(statement.basis);
      const stated = statement.basis === SOURCE_DEFAULT ? Object.hasOwn(statement, "value") && statement.evidence === defaultEvidence(statement.value)
        : statement.basis === EVIDENCE_EMPTY ? !evidenced(statement)
        : row !== undefined && (!evidenced(statement) || statement.evidence === row.evidence);
      if (!stated) problem(key, record.member, "omission_basis_invalid", statement.basis);
      if (evidenced(statement) === (statement.evidence === undefined)) problem(key, record.member, "omission_evidence_invalid", statement.basis);
      if (Object.hasOwn(statement, "value") && !fitsContract(corpus, inputs[index].descriptor, statement.value)) problem(key, record.member, "omission_value_invalid", statement.value);
      if (Object.hasOwn(statement, "from") && (statement.from === record.member || !members.has(statement.from))) problem(key, record.member, "omission_from_invalid", statement.from);
    });
    const own = new Set((contract[PARAMETERS.query]?.members ?? []).map((member) => member.name));
    for (const list of document.lists ?? []) {
      for (const entry of list.reach ?? []) {
        if (document.members.find((record) => record.member === entry.input)?.required) problem(key, entry.input, "reach_input_required");
        const named = [...new Set([...entry.whole_list.matchAll(INPUT_WORD)].map((match) => match[0]))].filter((word) => queryNames.has(word) && !own.has(word));
        if (named.length) problem(key, entry.input, "reach_whole_list_input_missing", named);
      }
    }
  }
}
