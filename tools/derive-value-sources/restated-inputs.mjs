import { recordKind, rulingBasis } from "./published-labels.mjs";
import { recordMember, recordsFromPath } from "./contract.mjs";
import { describeInput, describeRecordMember } from "./source-specs.mjs";
import { ARRAY, CONFIG, DOT, PARAMETERS } from "./settings.mjs";

const BASIS = CONFIG.attribution.basis.restated_input;

const statement = (text) => (typeof text === "string" ? text.replace(/\s+/g, " ").trim() : "");

const readsSameList = (resource, source) =>
  resource?.operation !== undefined && resource.operation === source?.operation && resource.records === source.records && resource.identity === source.identity;

const relativeName = (records, member) => {
  if (!records || typeof member !== "string" || !member.startsWith(records.prefix)) return undefined;
  const name = member.slice(records.prefix.length);
  return name.includes(ARRAY) || !recordMember(records, name) ? undefined : name;
};

const ownMember = (records, member) => {
  const name = relativeName(records, member);
  return name === undefined || name.includes(DOT) ? undefined : name;
};

const pathIdentities = (document) =>
  document.members.filter((record) => record.kind === recordKind("record_identity") && record.member.startsWith(`${PARAMETERS.path}:`));

const parameterName = (member) => member.slice(member.indexOf(":") + 1);

const ruledFor = (rulings, key, records) =>
  rulings.restated_inputs.filter((row) => row.operations.includes(key) && row.records === records);

function derivedOf(spec, records, list, inputs) {
  const restated = [];
  if (!spec) return restated;
  for (const condition of list.conditions) {
    const name = ownMember(records, condition.member);
    if (name === undefined) continue;
    const described = statement(describeRecordMember(spec, records, name));
    if (!described) continue;
    const fitting = inputs.filter((input) => readsSameList(condition.resource, input.source)
      && statement(describeInput(spec, { section: PARAMETERS.path, name: parameterName(input.member) })) === described);
    if (fitting.length !== 1) continue;
    restated.push({ member: condition.member, input: fitting[0].member, evidence: described, basis: BASIS });
  }
  return restated;
}

function ruledOf(rulings, key, records, derived) {
  const restated = [];
  for (const row of ruledFor(rulings, key, records.records)) {
    const member = `${records.prefix}${row.member}`;
    if (derived.some((entry) => entry.member === member && entry.input === row.input)) continue;
    row.used += 1;
    restated.push({ member, input: row.input, basis: rulingBasis(row.id), reason: row.reason });
  }
  return restated;
}

export function attachRestatedInputs(corpus, documents, sourceSpecs, rulings) {
  for (const [key, document] of documents) {
    const contract = corpus.operations.get(key).contract;
    const inputs = pathIdentities(document);
    for (const list of document.lists ?? []) {
      const records = recordsFromPath(contract, list.records);
      if (!records) continue;
      const derived = inputs.length ? derivedOf(sourceSpecs.get(key), records, list, inputs) : [];
      const restated = [...derived, ...ruledOf(rulings, key, records, derived)];
      if (restated.length) list.restates = restated;
    }
  }
}

function entryProblems(key, list, records, inputs, rulingByBasis, entry, problem) {
  const ruling = rulingByBasis.get(entry.basis);
  const derived = entry.basis === BASIS;
  const condition = list.conditions.find((c) => c.member === entry.member && c.resource?.operation !== undefined);
  const name = derived ? ownMember(records, entry.member) : relativeName(records, entry.member);
  if (name === undefined || (derived && !condition)) problem(key, entry.member, "restated_member_invalid", list.records);
  const input = inputs.get(entry.input);
  if (!input) problem(key, entry.member, "restated_input_invalid", entry.input);
  else if (derived && condition && !readsSameList(condition.resource, input.source)) problem(key, entry.member, "restated_source_differs", entry.input);
  const fitsRule = derived && typeof entry.evidence === "string" && entry.reason === undefined;
  const fitsRuling = ruling !== undefined && entry.reason === ruling.reason && entry.evidence === undefined
    && ruling.operations.includes(key) && ruling.records === list.records && `${records?.prefix}${ruling.member}` === entry.member && ruling.input === entry.input;
  if (!fitsRule && !fitsRuling) problem(key, entry.member, "restated_basis_invalid", entry.basis);
}

export function restatedProblems(corpus, rulings, documents, problem) {
  const rulingByBasis = new Map(rulings.restated_inputs.map((row) => [rulingBasis(row.id), row]));
  for (const [key, document] of documents) {
    const contract = corpus.operations.get(key).contract;
    const inputs = new Map(pathIdentities(document).map((record) => [record.member, record]));
    for (const list of document.lists ?? []) {
      const records = recordsFromPath(contract, list.records);
      const seen = new Set();
      for (const entry of list.restates ?? []) {
        if (seen.has(entry.member)) problem(key, entry.member, "restated_member_repeated", list.records);
        seen.add(entry.member);
        entryProblems(key, list, records, inputs, rulingByBasis, entry, problem);
      }
    }
  }
}
