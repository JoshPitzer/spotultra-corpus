import { recordKind } from "./published-labels.mjs";
import { recordMember, recordsFromPath } from "./contract.mjs";
import { describeInput, describeRecordMember } from "./source-specs.mjs";
import { ARRAY, CONFIG, DOT, PARAMETERS } from "./settings.mjs";

const BASIS = CONFIG.attribution.basis.restated_input;

const statement = (text) => (typeof text === "string" ? text.replace(/\s+/g, " ").trim() : "");

const readsSameList = (resource, source) =>
  resource?.operation !== undefined && resource.operation === source?.operation && resource.records === source.records && resource.identity === source.identity;

const ownMember = (records, member) => {
  if (!records || typeof member !== "string" || !member.startsWith(records.prefix)) return undefined;
  const name = member.slice(records.prefix.length);
  return name.includes(DOT) || name.includes(ARRAY) || !recordMember(records, name) ? undefined : name;
};

const pathIdentities = (document) =>
  document.members.filter((record) => record.kind === recordKind("record_identity") && record.member.startsWith(`${PARAMETERS.path}:`));

const parameterName = (member) => member.slice(member.indexOf(":") + 1);

function restatedOf(spec, records, list, inputs) {
  const restated = [];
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

export function attachRestatedInputs(corpus, documents, sourceSpecs) {
  for (const [key, document] of documents) {
    const spec = sourceSpecs.get(key);
    const inputs = pathIdentities(document);
    if (!spec || !inputs.length) continue;
    const contract = corpus.operations.get(key).contract;
    for (const list of document.lists ?? []) {
      const restated = restatedOf(spec, recordsFromPath(contract, list.records), list, inputs);
      if (restated.length) list.restates = restated;
    }
  }
}

export function restatedProblems(corpus, documents, problem) {
  for (const [key, document] of documents) {
    const contract = corpus.operations.get(key).contract;
    const inputs = new Map(pathIdentities(document).map((record) => [record.member, record]));
    for (const list of document.lists ?? []) {
      const records = recordsFromPath(contract, list.records);
      const seen = new Set();
      for (const entry of list.restates ?? []) {
        if (seen.has(entry.member)) problem(key, entry.member, "restated_member_repeated", list.records);
        seen.add(entry.member);
        const condition = list.conditions.find((c) => c.member === entry.member && c.resource?.operation !== undefined);
        if (ownMember(records, entry.member) === undefined || !condition) problem(key, entry.member, "restated_member_invalid", list.records);
        const input = inputs.get(entry.input);
        if (!input) problem(key, entry.member, "restated_input_invalid", entry.input);
        else if (condition && !readsSameList(condition.resource, input.source)) problem(key, entry.member, "restated_source_differs", entry.input);
        if (entry.basis !== BASIS) problem(key, entry.member, "restated_basis_invalid", entry.basis);
      }
    }
  }
}
