import { recordKind } from "./published-labels.mjs";
import { CONFIG, DOT, SWAGGER } from "./settings.mjs";
import { leafOf } from "./contract.mjs";
import { describeInput } from "./source-specs.mjs";

const markup = CONFIG.prose.evidence_markup.map(({ pattern, replacement }) => ({ pattern: new RegExp(pattern, "g"), replacement }));
const numericMeaning = new RegExp(CONFIG.prose.numeric_meaning, "g");
const sentenceBoundary = new RegExp(CONFIG.prose.sentence_boundary);

const { evidence, named, signal_pattern, time_zone, binary_root, contract_formats } = CONFIG.forms;
const { max_length: evidenceLimit, suffix } = evidence;
const formSignal = new RegExp(signal_pattern, "i");
const namedForms = named.map((form) => ({
  name: form.name,
  text: new RegExp(form.text_pattern, "i"),
  leaf: form.leaf_pattern && new RegExp(form.leaf_pattern),
}));
const qualifiedMembers = new Set(time_zone.qualifies);
const excludedEvidence = new RegExp(time_zone.excluded_evidence_pattern);

function formOf(spec, input) {
  const text = describeInput(spec, input);
  if (!text) return undefined;
  let stripped = text;
  for (const { pattern, replacement } of markup) stripped = stripped.replace(pattern, replacement);
  const plain = stripped.replace(/\s+/g, " ").trim();
  const sentence = plain.split(sentenceBoundary).find((part) => formSignal.test(part));
  if (!sentence) return undefined;
  const form = {
    evidence: sentence.length > evidenceLimit ? sentence.slice(0, evidenceLimit - suffix.length) + suffix : sentence,
  };
  const match = namedForms.find(({ text, leaf }) => text.test(plain) && (!leaf || leaf.test(input.leaf)));
  if (match) form.named = match.name;
  return form;
}

function meaningsOf(text) {
  if (!text) return undefined;
  const found = [...text.matchAll(numericMeaning)];
  if (found.length < CONFIG.forms.minimum_meanings) return undefined;
  return Object.fromEntries(found.map((m) => [m[2], [m[1]]]));
}

export function completePersons(spec, inputs, members) {
  const inputByMember = new Map(inputs.map((input) => [input.member, input]));
  for (const record of members) {
    const input = inputByMember.get(record.member);
    if (record.kind === recordKind("record_person") && record.form === undefined) {
      if (record.member === `body:${CONFIG.addresses.root_member}` && (input.descriptor.format === SWAGGER.binaryFormat || input.descriptor.type === "binary")) {
        record.form = { ...binary_root };
      } else {
        const declared = contract_formats[input.descriptor.format];
        const form = formOf(spec, input) ?? (declared && { ...declared });
        if (form) record.form = form;
      }
    }
    if ([recordKind("record_person"), recordKind("record_identity")].includes(record.kind) && input.descriptor.type === "integer") {
      const meanings = meaningsOf(describeInput(spec, input));
      if (meanings) {
        if (record.kind === recordKind("record_person")) {
          record.kind = recordKind("record_fixed_values");
          record.source = { values: Object.keys(meanings).map(Number) };
          record.basis = CONFIG.attribution.basis.described_values;
          delete record.form;
        }
        record.meanings = meanings;
      }
    }
  }
  for (const record of members) {
    const input = inputByMember.get(record.member);
    if (input.leaf === time_zone.member) {
      const parent = record.member.slice(0, record.member.length - time_zone.member.length);
      const qualifies = members
        .filter((m) => m.member.startsWith(parent) && m.member !== record.member)
        .filter((m) => qualifiedMembers.has(leafOf(m.member.slice(parent.length))) && !m.member.slice(parent.length).includes(DOT))
        .filter((m) => !excludedEvidence.test(m.form?.evidence ?? ""))
        .map((m) => m.member);
      if (qualifies.length) record.qualifies = qualifies;
    }
  }
}
