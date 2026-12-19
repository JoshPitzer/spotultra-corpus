import { recordMember, recordsFromPath } from "./contract.mjs";
import { fail } from "./files.mjs";
import { CONFIG, PUBLISHED_CONTRACT } from "./settings.mjs";

function endpoint(corpus, documents, operation, records) {
  const contract = corpus.live.get(operation)?.contract;
  const document = documents.get(operation);
  const list = document?.lists?.find((entry) => entry.records === records);
  const shape = list && recordsFromPath(contract, records);
  if (!shape || contract.method !== CONFIG.operations.list_method || list.key?.length !== 1) {
    fail("in_kind_list_invalid", { operation, records });
  }
  const has = (member) => typeof member === "string" && member.startsWith(shape.prefix) && recordMember(shape, member.slice(shape.prefix.length));
  return { operation, document, list, key: list.key[0], has };
}

function validateRead(corpus, documents, owner, other, read) {
  const invalid = (code, detail) => fail(code, { operation: owner.operation, with: other.operation, detail });
  const mapped = new Set();
  if (!Array.isArray(read.members)) invalid("in_kind_members_invalid");
  for (const mapping of read.members) {
    if (!owner.has(mapping?.to) || !other.has(mapping?.from) || mapped.has(mapping.to)) invalid("in_kind_member_invalid", mapping);
    mapped.add(mapping.to);
    if (mapping.values !== undefined && (!Array.isArray(mapping.values) || !mapping.values.length ||
        new Set(mapping.values.map((pair) => pair?.from)).size !== mapping.values.length)) invalid("in_kind_values_invalid", mapping);
  }
  if (!read.members.some((m) => m.to === owner.key && m.from === other.key && m.values === undefined)) invalid("in_kind_key_unmapped");
  const supplied = new Set();
  const primaryInput = (name) => owner.document.members.some((m) => m.member === name);
  let fan = false;
  for (const input of read.inputs ?? []) {
    const member = other.document.members.find((m) => m.member === input?.input);
    if (!member || supplied.has(input.input)) invalid("in_kind_input_invalid", input);
    supplied.add(input.input);
    if (input.from_records !== undefined) {
      if (fan || !owner.has(input.from_records)) invalid("in_kind_fan_invalid", input);
      fan = true;
    } else if (!primaryInput(input.from_input)) invalid("in_kind_input_invalid", input);
    if (input.and_own_source) {
      const source = member.source;
      const supplier = documents.get(source?.operation);
      if (!supplier || source.context?.length || supplier.members.some((m) => m.required) ||
          !supplier.lists?.some((list) => list.records === source.records)) invalid("in_kind_source_invalid", input);
    }
  }
  for (const member of other.document.members) {
    if (member.required && !supplied.has(member.member)) invalid("in_kind_input_unfilled", member.member);
  }
  for (const condition of read.where ?? []) {
    if (!other.has(condition?.member) || !primaryInput(condition.equals_input)) invalid("in_kind_condition_invalid", condition);
  }
  for (const write of read.writes ?? []) {
    const target = corpus.live.get(write?.operation)?.contract;
    if (!target || target.method === CONFIG.operations.list_method || target.effect === PUBLISHED_CONTRACT.vocabulary.readEffect ||
        !documents.get(write.operation).members.some((m) => m.source?.operation === owner.operation && m.source.records === owner.list.records)) {
      invalid("in_kind_write_invalid", write);
    }
  }
}

export function attachInKind(corpus, documents, rulings) {
  const pairs = new Set();
  for (const row of rulings.in_kind) {
    if (Object.keys(row).some((key) => !["id", "resource", "reason", "reads", "used"].includes(key)) ||
        !Array.isArray(row.reads) || !row.reads.length) fail("in_kind_ruling_invalid", row.id);
    for (const read of row.reads) {
      const { operation, records, with: peer, ...options } = read;
      if (!peer || Object.keys(peer).some((key) => !["operation", "records"].includes(key)) ||
          Object.keys(options).some((key) => !["members", "inputs", "where", "writes"].includes(key)) ||
          ["inputs", "where", "writes"].some((key) => Object.hasOwn(options, key) && !Array.isArray(options[key]))) {
        fail("in_kind_ruling_invalid", row.id);
      }
      const owner = endpoint(corpus, documents, operation, records);
      const other = endpoint(corpus, documents, peer.operation, peer.records);
      const pair = JSON.stringify([operation, records, peer.operation, peer.records]);
      if (operation === peer.operation || pairs.has(pair)) fail("in_kind_duplicate", pair);
      pairs.add(pair);
      validateRead(corpus, documents, owner, other, options);
      const entry = { group: row.id, resource: row.resource, evidence: row.reason, with: { ...peer, key: other.key }, ...options };
      (owner.list.in_kind ??= []).push(entry);
      row.used += 1;
    }
  }
}
