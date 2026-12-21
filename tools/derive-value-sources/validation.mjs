import { isRulingBasis, publishedLabel, recordKind, rulingBasis } from "./published-labels.mjs";
import { existsSync } from "node:fs";
import { contentProblem, getPlacesOf } from "./content.mjs";
import { collectionKey, conditionPaths, inputsOf, isAdminPath, isParameter, recordMember, recordsFromPath, segmentsOf, successVariants } from "./contract.mjs";
import { contractInputProblems } from "./contract-inputs.mjs";
import { unboundReason, handoverCandidates, otherKindHandover, readsOf, sharedPath } from "./handovers.mjs";
import { pagingOf, scopeOf, supplierPathParameters } from "./identity-sources.mjs";
import { acceptsKeys, checkShapes, shapeKeys } from "./manifest.mjs";
import { omissionProblems } from "./omissions.mjs";
import { personSources } from "./record-sources.mjs";
import { restatedProblems } from "./restated-inputs.mjs";
import { allRulings } from "./rulings.mjs";
import { ARRAY, CHILD, CONFIG, DOT, HEADER, PARAMETERS, RESPONSE } from "./settings.mjs";

let rulingById = () => undefined;
let handoverRulingIds = new Set();

export function check(corpus, rulings, documents, manifest) {
  const byId = new Map(allRulings(rulings).map((row) => [rulingBasis(row.id), row]));
  rulingById = (basis) => byId.get(basis);
  handoverRulingIds = new Set((rulings.handover_contexts ?? []).map((row) => rulingBasis(row.id)));
  const operationReferences = new Set(Object.values(manifest.objects).flatMap((definition) =>
    Object.entries(definition.keys ?? {}).filter(([, type]) => type === "~operation").map(([name]) => name.replace(/\?$/, ""))
  ));
  const failures = [...(documents.naming_failures ?? []), ...(documents.omission_failures ?? [])];
  const problem = (op, member, code, detail) =>
    failures.push({ op, member, code, ...(detail === undefined ? {} : { detail }) });
  checkListNaming(corpus, documents, problem);
  restatedProblems(corpus, rulings, documents, problem);
  for (const history of rulings.list_history) {
    const list = documents.get(history.operation)?.lists?.find((entry) => entry.records === history.records);
    for (const member of history.timestamps) {
      const condition = list?.conditions.find((entry) => entry.member === member && entry.compare === publishedLabel("compare", "date"));
      if (!condition?.comparison) problem(history.operation, member, "history_timestamp_missing", history.id);
    }
  }
  const explicitGaps = new Set(allRulings(rulings).filter((row) => row.kind === recordKind("record_gap")).map((row) => rulingBasis(row.id)));
  const getPlaces = getPlacesOf(corpus);
  for (const [key, document] of documents) {
    const op = corpus.operations.get(key);
    const inputs = inputsOf(op.contract);
    for (const entry of document.content ?? []) {
      const code = contentProblem(corpus, getPlaces, op, document.members, entry);
      if (code !== undefined) problem(key, entry.input, code);
    }
    for (const { code, detail } of contractInputProblems(op.contract)) problem(key, null, code, detail);
    if (document.members.length !== inputs.length) problem(key, null, "record_count_mismatch");
    const memberSet = new Set(document.members.map((m) => m.member));
    const supplierInputs = new Set(inputs.map((i) => i.member));
    for (const entry of document.service_refusals ?? []) if (!memberSet.has(entry.member)) problem(key, entry.member, "service_refusal_member_missing");
    for (const list of document.lists ?? []) {
      const records = recordsFromPath(op.contract, list.records);
      if (!records) { problem(key, list.records, "list_records_missing"); continue; }
      const within = (member) => member?.startsWith(records.prefix) && recordMember(records, member.slice(records.prefix.length));
      if (!list.show.length) problem(key, list.records, "list_show_empty");
      for (const m of list.key ?? []) if (!within(m)) problem(key, list.records, "list_key_member_missing", m);
      if (list.key && new Set(list.key).size !== list.key.length) problem(key, list.records, "list_key_member_repeated", list.key);
      if (Array.isArray(list.key) && !list.key.length) problem(key, list.records, "list_key_empty");
      if (list.name !== null && !within(list.name)) problem(key, list.records, "list_name_member_missing", list.name);
      for (const m of list.match_on ?? []) if (!within(m)) problem(key, list.records, "list_match_on_member_missing", m);
      for (const m of list.show) if (!within(m)) problem(key, list.records, "list_show_member_missing", m);
      for (const c of list.conditions) {
        if (!(c.member.startsWith(records.prefix) && conditionPaths(records.members).some((entry) => entry.name === c.member.slice(records.prefix.length)))) problem(key, c.member, "condition_member_missing");
        if (c.compare === publishedLabel("compare", "identity") && !c.resource?.operation && !c.resource?.gap) problem(key, c.member, "condition_resource_missing", c.resource);
        if (c.resource?.lookup) checkLookup(corpus, documents, key, c.member, c.resource.lookup, recordMember(records, c.resource.lookup.by.slice(records.prefix.length)), problem);
        if (c.resource?.operation) checkMatchFilter(corpus, key, c.member, c.resource, problem);
        if (c.lookup !== undefined) {
          const looked = { member: c.member, basis: c.basis, source: c.lookup.source };
          if (c.compare !== publishedLabel("compare", "value") || !c.lookup.source) problem(key, c.member, "condition_lookup_invalid");
          else {
            checkIdentity(corpus, key, looked, { members: [] }, manifest, problem, list.conditions);
            checkSearchEach(documents, key, c.member, c.lookup.source, problem);
            if (!(documents.get(c.lookup.source.operation)?.lists ?? []).some((l) => l.records === c.lookup.source.records)) problem(key, c.member, "list_entry_missing", c.lookup.source.operation);
            if (c.lookup.source.identity_part !== undefined) checkIdentityPart(corpus, key, c.member, c.lookup.source, problem);
          }
        }
        if (c.resource?.operation && !corpus.operations.has(c.resource.operation)) problem(key, c.member, "condition_resource_operation_missing");
        if (c.resource?.operation && corpus.operations.has(c.resource.operation) && !(documents.get(c.resource.operation)?.lists ?? []).some((l) => l.records === c.resource.records)) problem(key, c.member, "list_entry_missing", c.resource.operation);
        if (c.resource?.operation && corpus.operations.has(c.resource.operation)) {
          const supplierRecords = recordsFromPath(corpus.operations.get(c.resource.operation).contract, c.resource.records);
          const held = (member) => supplierRecords && member?.startsWith(supplierRecords.prefix) && recordMember(supplierRecords, member.slice(supplierRecords.prefix.length));
          if (!supplierRecords) problem(key, c.member, "condition_resource_records_missing", c.resource.records);
          else {
            if (!held(c.resource.identity)) problem(key, c.member, "condition_resource_identity_missing", c.resource.identity);
            if (c.resource.name !== null && !held(c.resource.name)) problem(key, c.member, "condition_resource_name_missing", c.resource.name);
            for (const m of c.resource.match_on ?? []) if (!held(m)) problem(key, c.member, "condition_resource_match_on_missing", m);
          }
          const resourceInputs = new Set(inputsOf(corpus.operations.get(c.resource.operation).contract).map((i) => i.member));
          for (const name of supplierPathParameters(corpus.operations.get(c.resource.operation))) {
            if (!(c.resource.context ?? []).some((b) => b.input === `${PARAMETERS.path}:${name}`)) problem(key, c.member, "condition_resource_input_unbound", name);
          }
          for (const b of c.resource.context ?? []) {
            if (!resourceInputs.has(b.input)) problem(key, c.member, "condition_binding_input_missing", b.input);
            const sources = ["from", "from_member", "value"].filter((f) => b[f] !== undefined);
            if (sources.length > 1 || (sources.length === 0 && b.when_absent === undefined)) problem(key, c.member, "condition_binding_invalid", b);
            if (b.from !== undefined && !supplierInputs.has(b.from)) problem(key, c.member, "condition_binding_from_missing", b.from);
            if (b.from_member !== undefined && !within(b.from_member)) problem(key, c.member, "condition_binding_member_missing", b.from_member);
          }
        }
        if (c.compare === publishedLabel("compare", CHILD.compare)) {
          const childDocument = corpus.live.has(c.child.operation) ? documents.get(c.child.operation) : undefined;
          if (!childDocument) problem(key, c.member, "child_operation_missing", c.child.operation);
          else {
            if (!(childDocument.lists ?? []).some((l) => l.records === c.child.records)) problem(key, c.member, "child_list_entry_missing", c.child);
            const childInputs = new Set(childDocument.members.map((m) => m.member));
            const bound = new Set(c.child.context.map((b) => b.input));
            for (const m of childDocument.members) {
              if (m.required && !bound.has(m.member) && m.source?.fixed_value === undefined) problem(key, c.member, "child_input_unbound", m.member);
            }
            for (const b of c.child.context) {
              if (!childInputs.has(b.input)) problem(key, c.member, "child_binding_input_missing", b.input);
              if (b.from !== undefined && !supplierInputs.has(b.from)) problem(key, c.member, "child_binding_from_missing", b.from);
              if (b.from_member !== undefined && !within(b.from_member)) problem(key, c.member, "child_binding_member_missing", b.from_member);
            }
            if (!c.child.context.some((b) => b.from_member !== undefined)) problem(key, c.member, "child_not_bound_to_record", c.child.operation);
          }
          if (list.conditions.filter((other) => other.child?.operation === c.child.operation).length > 1) problem(key, c.member, "child_duplicate", c.child.operation);
        }
        if (c.filter && !supplierInputs.has(c.filter.input)) problem(key, c.member, "condition_filter_missing", c.filter.input);
        for (const w of c.filter?.with ?? []) if (!supplierInputs.has(w.input)) problem(key, c.member, "condition_filter_missing", w.input);
        if (c.compare === publishedLabel("compare", "fixed_values") && c.enum_ref !== undefined && !corpus.enumIds.has(c.enum_ref)) problem(key, c.member, "enum_missing", c.enum_ref);
        if (c.compare === publishedLabel("compare", "fixed_values")) for (const value of Object.keys(c.meanings ?? {})) if (!(c.enum_ref !== undefined ? corpus.enumKnownValues.get(c.enum_ref) ?? [] : c.values ?? []).some((allowed) => String(allowed) === value)) problem(key, c.member, "meaning_value_unknown", value);
      }
      for (const r of list.reach ?? []) if (!supplierInputs.has(r.input)) problem(key, list.records, "reach_input_missing", r.input);
    }
    for (const choice of document.choices ?? []) {
      if (!Object.values(CONFIG.choices.cardinality).includes(choice.choose)) problem(key, choice.at, "choice_kind_invalid");
      if (choice.branches.length < 1) problem(key, choice.at, "choice_without_branches");
      if (typeof choice.selected_by === "object" && !memberSet.has(choice.selected_by.member)) problem(key, choice.at, "choice_selector_missing");
      for (const branch of choice.branches) {
        for (const m of branch.members) if (!memberSet.has(m)) problem(key, choice.at, "choice_member_missing", m);
        for (const m of branch.required) if (!branch.members.includes(m)) problem(key, choice.at, "choice_required_outside_branch", m);
      }
    }
    checkChoiceScopes(op, document.choices ?? [], (member, code, detail) => problem(key, member, code, detail));
    for (const reference of retiredReferences(document, corpus.retired, operationReferences)) problem(key, null, "retired_operation_named", reference);
    const seen = new Set();
    document.members.forEach((record, index) => {
      if (inputs[index]?.member !== record.member) problem(key, record.member, "record_member_mismatch");
      if (seen.has(record.member)) problem(key, record.member, "record_duplicate");
      seen.add(record.member);
      if (!manifest.vocabularies.kind.includes(record.kind)) return problem(key, record.member, "kind_invalid");
      if (record.kind === recordKind("record_gap")) {
        if (!explicitGaps.has(record.basis)) problem(key, record.member, "gap_not_reviewed", record.gap);
        if (record.lookup) checkLookup(corpus, documents, key, record.member, record.lookup, inputs.find((input) => input.member === record.lookup.by)?.descriptor, problem);
        if (record.sign_in_name !== undefined) {
          if (!Object.hasOwn(record.lookup?.sources ?? {}, record.sign_in_name.for)) problem(key, record.member, "sign_in_name_kind_unknown", record.sign_in_name.for);
          for (const operation of record.sign_in_name.operations) if (!corpus.live.has(operation) || operation === key) problem(key, record.member, "sign_in_name_operation_missing", operation);
        }
        return;
      }
      if (record.member.startsWith("body:") && record.required && op.contract.body?.required !== true) {
        problem(key, record.member, "required_under_optional_body");
      }
      if (record.kind === recordKind("record_option") && record.required) problem(key, record.member, "required_option_without_source");
      if ((record.existing !== undefined || record.form !== undefined) && record.kind !== recordKind("record_person")) {
        problem(key, record.member, "person_detail_outside_person");
      }
      for (const m of record.qualifies ?? []) if (!memberSet.has(m)) problem(key, record.member, "qualifies_member_missing", m);
      if (record.accepts !== undefined) {
        const valid = Array.isArray(record.accepts) &&
          record.accepts.every((a) => a.form && (a.from === publishedLabel("accepts_from", "person") || (a.from === publishedLabel("accepts_from", "gap") && a.gap))) &&
          record.accepts.some((a) => a.from === publishedLabel("accepts_from", "person"));
        if (record.kind !== recordKind("record_person") || !valid) problem(key, record.member, "accepts_invalid");
      }
      if (record.kind === recordKind("record_identity")) {
        checkIdentity(corpus, key, record, document, manifest, problem);
        checkSearchEach(documents, key, record.member, record.source, problem);
        const input = inputs[index];
        if ((input?.descriptor.type === "array" || input?.array) && !(record.many?.element && record.many?.fill)) {
          problem(key, record.member, "many_without_element_source");
        }
        for (const condition of [...record.records?.requires ?? [], ...record.records?.excludes ?? []]) {
          const supplier = corpus.operations.get(record.source.operation);
          const records = supplier && recordsFromPath(supplier.contract, record.source.records);
          if (!records || !condition.member.startsWith(records.prefix) || !recordMember(records, condition.member.slice(records.prefix.length))) {
            problem(key, record.member, "record_rule_member_missing", condition.member);
          }
        }
        if (record.records !== undefined && !record.records.requires?.length && !record.records.excludes?.length) problem(key, record.member, "record_rule_empty");
        const supplierDocument = documents.get(record.source.operation);
        if (!(supplierDocument?.lists ?? []).some((l) => l.records === record.source.records)) problem(key, record.member, "list_entry_missing");
        for (const entry of record.source.held_by ?? []) checkHeld(corpus, documents, key, op, record, entry, manifest, problem);
        if (record.source.composed !== undefined) checkComposed(corpus, key, record, manifest, problem);
        if (record.source.identity_part !== undefined) checkIdentityPart(corpus, key, record.member, record.source, problem);
      }
      if (record.kind === recordKind("record_person") && record.lookup !== undefined) {
        const anyOf = record.lookup.any_of;
        const sources = anyOf ?? (record.lookup.source === undefined ? [] : [record.lookup.source]);
        if ((record.lookup.source === undefined) === (anyOf === undefined)) problem(key, record.member, "person_lookup_without_source");
        if (anyOf !== undefined && (anyOf.length < 2 || new Set(anyOf.map((s) => `${s.operation} ${s.records}`)).size !== anyOf.length)) problem(key, record.member, "lookup_any_of_invalid", anyOf.map((s) => s.operation));
        for (const source of sources) {
          const looked = { member: record.member, basis: record.basis, source };
          checkIdentity(corpus, key, looked, document, manifest, problem);
          checkSearchEach(documents, key, record.member, source, problem);
          if (!(documents.get(source.operation)?.lists ?? []).some((l) => l.records === source.records)) problem(key, record.member, "list_entry_missing");
          if (source.composed !== undefined) checkComposed(corpus, key, looked, manifest, problem);
          if (source.identity_part !== undefined) checkIdentityPart(corpus, key, record.member, source, problem);
        }
      }
      if (record.kind === recordKind("record_person") && record.default !== undefined) checkPersonDefault(corpus, documents, key, record, document, inputs, manifest, problem);
      if (record.encoded !== undefined) {
        const sibling = document.members.find((other) => other.member === record.encoded.when.member);
        const allowed = sibling?.kind === recordKind("record_fixed_values") && sibling.source?.enum_ref !== undefined ? corpus.enumKnownValues.get(sibling.source.enum_ref) ?? [] : [];
        if (record.kind !== recordKind("record_person") || !record.encoded.when.values.length || !record.encoded.when.values.every((value) => allowed.includes(value))) problem(key, record.member, "encoded_sibling_invalid", record.encoded.when);
      }
      if (record.kind === recordKind("record_same_record")) checkSameRecord(corpus, key, record, document, problem);
      if (record.kind === recordKind("record_from_inputs")) checkFromInputs(key, record, inputs, problem);
      if (record.kind === recordKind("record_fixed_values")) {
        const s = record.source ?? {};
        const forms = ["enum_ref", "values", "fixed_value"].filter((k) => s[k] !== undefined);
        if (forms.length !== 1) problem(key, record.member, "fixed_values_source_invalid");
        if (s.enum_ref !== undefined && !corpus.enumIds.has(s.enum_ref)) problem(key, record.member, "enum_missing", s.enum_ref);
        if (s.enum_ref !== undefined) for (const value of Object.keys(record.meanings ?? {})) if (!(corpus.enumKnownValues.get(s.enum_ref) ?? []).some((allowed) => String(allowed) === value)) problem(key, record.member, "meaning_value_unknown", value);
      }
      if (record.kind === recordKind("record_runtime") && !record.source?.handled_by) problem(key, record.member, "runtime_unexplained");
      if (record.kind === recordKind("record_runtime") && record.source?.produced_by) {
        const producer = corpus.operations.get(record.source.produced_by);
        if (!producer) problem(key, record.member, "runtime_producer_missing");
        else if (!producerReturns(producer.contract, record.source.returns)) problem(key, record.member, "runtime_returns_missing", record.source.returns);
        if (producer) checkProducerContext(producer, op, document, key, record, manifest, problem);
      }
      if ([recordKind("record_person"), recordKind("record_option")].includes(record.kind) && record.source !== undefined) problem(key, record.member, "unexpected_source");
    });
  }
  for (const key of corpus.retired) {
    if (existsSync(corpus.operations.get(key).outputFile)) problem(key, null, "retired_value_source_present");
  }
  omissionProblems(corpus, rulings, documents, problem);
  checkShapes(manifest, documents, problem);
  for (const row of allRulings(rulings)) if (row.used === 0) problem(null, null, "ruling_unused", row.id);
  return failures;
}

// Every consumer of a list names and matches its records as the list does; only its identity is its own.
function checkListNaming(corpus, documents, problem) {
  const lists = new Map();
  for (const [key, document] of documents) for (const list of document.lists ?? []) lists.set(`${key} ${list.records}`, list);
  for (const [key, document] of documents) {
    const compare = (member, source) => {
      const list = lists.get(`${source.operation} ${source.records}`);
      if (!list) return;
      if (source.name !== list.name || JSON.stringify(source.match_on) !== JSON.stringify(list.match_on)) {
        problem(key, member, "list_naming_differs", { operation: source.operation, records: source.records, name: source.name, list_name: list.name });
      }
    };
    for (const record of document.members) {
      if (record.kind === recordKind("record_identity")) compare(record.member, record.source);
      for (const source of Object.values(record.lookup?.sources ?? {})) compare(record.member, source);
      if (record.lookup?.source) compare(record.member, record.lookup.source);
      for (const source of record.lookup?.any_of ?? []) compare(record.member, source);
    }
    for (const list of document.lists ?? []) for (const c of list.conditions) {
      if (c.resource?.operation) compare(c.member, c.resource);
      for (const source of Object.values(c.resource?.lookup?.sources ?? {})) compare(c.member, source);
      if (c.lookup?.source) compare(c.member, c.lookup.source);
    }
  }
}

function checkChoiceScopes(op, choices, problem) {
  const discriminators = op.contract.body?.discriminators ?? [];
  choices.forEach((choice, index) => {
    const discriminator = typeof choice.selected_by === "object" ? discriminators.find((d) => `body:${d.path}` === choice.selected_by.member) : undefined;
    const expected = discriminator?.scope ? { member: `body:${discriminator.scope.path}`, values: discriminator.scope.values } : null;
    if (JSON.stringify(choice.scope ?? null) !== JSON.stringify(expected)) problem(choice.at, "choice_scope_mismatch", { expected, found: choice.scope ?? null });
    if (choice.scope === undefined) return;
    const enclosing = choices.slice(0, index).find((other) => typeof other.selected_by === "object" && other.selected_by.member === choice.scope.member);
    if (!enclosing) return problem(choice.at, "choice_scope_enclosing_missing", choice.scope.member);
    for (const value of choice.scope.values) if (!enclosing.branches.some((branch) => branch.value === value)) problem(choice.at, "choice_scope_value_unknown", value);
  });
}

function retiredReferences(value, retired, references, at = "") {
  if (Array.isArray(value)) return value.flatMap((item, index) => retiredReferences(item, retired, references, `${at}[${index}]`));
  if (value === null || typeof value !== "object") return [];
  return Object.entries(value).flatMap(([key, item]) => {
    const where = at ? `${at}.${key}` : key;
    const named = references.has(key) && retired.has(item) ? [{ at: where, operation: item }] : [];
    return [...named, ...retiredReferences(item, retired, references, where)];
  });
}

function checkMatchFilter(corpus, key, member, source, problem) {
  const filter = source.match_filter;
  const supplier = corpus.operations.get(source.operation);
  if (!filter || !supplier) return;
  const input = inputsOf(supplier.contract).find((candidate) => candidate.member === filter.input);
  if (!input || input.required || input.descriptor.type !== "string") problem(key, member, "match_filter_input_invalid", filter.input);
  if (!rulingById(filter.basis)) problem(key, member, "match_filter_not_ruled", filter.basis);
  for (const matched of source.match_on) {
    const name = matched.slice(source.records.length + DOT.length);
    if (name.includes(DOT) || name.includes(ARRAY)) problem(key, member, "match_filter_member_nested", matched);
  }
}

function checkLookup(corpus, documents, key, member, lookup, sibling, problem) {
  if (!sibling) return problem(key, member, "lookup_by_missing", lookup.by);
  const allowed = sibling.enum_ref === undefined ? undefined : corpus.enumKnownValues.get(sibling.enum_ref);
  if (!allowed) return problem(key, member, "lookup_by_without_values", lookup.by);
  if (!Object.keys(lookup.sources).length) problem(key, member, "lookup_without_sources");
  for (const [value, source] of Object.entries(lookup.sources)) {
    if (!allowed.includes(value)) problem(key, member, "lookup_value_unknown", value);
    const supplier = corpus.live.get(source.operation);
    const records = supplier && recordsFromPath(supplier.contract, source.records);
    if (!supplier || supplier.contract.method !== CONFIG.operations.list_method || !records) { problem(key, member, "lookup_source_not_list", source.operation); continue; }
    const within = (name) => name?.startsWith(records.prefix) && recordMember(records, name.slice(records.prefix.length));
    if (supplier.contract.path !== source.collection || !within(source.identity) || (source.name !== null && !within(source.name)) || source.match_on.some((name) => !within(name))) problem(key, member, "lookup_source_member_missing", source.operation);
    if (!source.match_on.length) problem(key, member, "lookup_source_unselectable", source.operation);
    if (source.scope !== scopeOf(supplier.contract) || JSON.stringify(source.paging) !== JSON.stringify(pagingOf(supplier.contract, records))) problem(key, member, "lookup_source_mismatch", source.operation);
    if (inputsOf(supplier.contract).some((input) => input.required && input.descriptor.fixed_value === undefined)) problem(key, member, "lookup_source_input_unbound", source.operation);
    if (!(documents.get(source.operation)?.lists ?? []).some((list) => list.records === source.records)) problem(key, member, "list_entry_missing", source.operation);
    checkMatchFilter(corpus, key, member, source, problem);
  }
}

function checkIdentity(corpus, key, record, document, manifest, problem, conditions) {
  const s = record.source;
  const supplier = s && corpus.operations.get(s.operation);
  if (!supplier) return problem(key, record.member, "identity_supplier_missing");
  if (supplier.contract.method !== CONFIG.operations.list_method) problem(key, record.member, "identity_supplier_not_get");
  const records = recordsFromPath(supplier.contract, s.records);
  if (!records) return problem(key, record.member, "identity_supplier_not_list");
  if (supplier.contract.path !== s.collection) problem(key, record.member, "identity_collection_mismatch");
  const within = (member) => member?.startsWith(records.prefix) && recordMember(records, member.slice(records.prefix.length));
  if (!within(s.identity)) problem(key, record.member, "identity_member_missing");
  if (s.name !== null && !within(s.name)) problem(key, record.member, "name_member_missing");
  for (const member of s.match_on ?? []) if (!within(member)) problem(key, record.member, "match_on_member_missing", member);
  if (s.scope !== scopeOf(supplier.contract)) problem(key, record.member, "scope_mismatch");
  if (JSON.stringify(s.paging) !== JSON.stringify(pagingOf(supplier.contract, records))) problem(key, record.member, "paging_mismatch");
  if (s.paging?.by === publishedLabel("paging", "continuation") && !s.paging.uri && !(s.paging.token && (s.paging.token_query_parameter || s.paging.token_body_member))) {
    problem(key, record.member, "paging_not_continuable");
  }
  for (const entry of s.handed_over_by ?? []) {
    if (!corpus.operations.has(entry.operation)) problem(key, record.member, "handover_producer_missing", entry.operation);
    checkHandover(corpus, key, corpus.operations.get(key), record, entry, manifest, problem);
  }
  for (const narrowing of s.select_by ?? []) {
    if (!within(narrowing.member)) problem(key, record.member, "select_by_member_missing", narrowing.member);
    if (!inputsOf(supplier.contract).some((i) => i.member === narrowing.filter)) problem(key, record.member, "select_by_filter_missing", narrowing.filter);
  }
  if (!(s.match_on?.length) && !(s.handed_over_by?.length)) problem(key, record.member, "identity_unselectable", s.operation);
  checkMatchFilter(corpus, key, record.member, s, problem);
  if (isAdminPath(corpus.operations.get(key).contract.path) && s.scope === publishedLabel("scope", "caller") && !s.scope_limitation) {
    problem(key, record.member, "scope_narrower_than_consumer", s.operation);
  }
  if (record.basis === CONFIG.attribution.basis.path_collection_list) {
    const consumer = corpus.operations.get(key).contract;
    const segments = segmentsOf(consumer.path);
    const at = segments.indexOf(`{${record.member.slice(PARAMETERS.path.length + 1)}}`);
    const owning = collectionKey(consumer.host, segments.slice(0, at));
    if (owning !== collectionKey(supplier.contract.host, segmentsOf(supplier.contract.path))) {
      problem(key, record.member, "identity_not_owning_collection");
    }
  }
  if (!isRulingBasis(record.basis) && s.operation === key) problem(key, record.member, "identity_supplier_is_self");
  if (isParameter(segmentsOf(supplier.contract.path).at(-1)) && !rulingById(record.basis)?.enclosing_record) {
    problem(key, record.member, "identity_supplier_is_get_by_id", s.operation);
  }
  const supplierInputs = new Set(inputsOf(supplier.contract).map((i) => i.member));
  const consumerInputs = new Set(document.members.map((m) => m.member));
  for (const constraint of s.match ?? []) {
    if (!within(constraint.record_member)) problem(key, record.member, "match_member_missing", constraint);
    if (!consumerInputsOf(document).has(constraint.equals)) problem(key, record.member, "match_input_missing", constraint);
  }
  for (const binding of s.context ?? []) {
    if (!supplierInputs.has(binding.input)) problem(key, record.member, "context_supplier_input_missing", binding);
    if (binding.from !== undefined && !consumerInputs.has(binding.from)) problem(key, record.member, "context_consumer_input_missing", binding);
    if (binding.fallback !== undefined && !consumerInputs.has(binding.fallback)) problem(key, record.member, "context_fallback_missing", binding);
    if (binding.suffix !== undefined && (binding.from === undefined || typeof binding.suffix !== "string" || binding.suffix.length === 0)) problem(key, record.member, "context_suffix_invalid", binding);
    if ([binding.from, binding.value, binding.from_match, binding.from_condition].filter((given) => given !== undefined).length !== 1) problem(key, record.member, "context_binding_invalid", binding);
    if (binding.from_condition !== undefined && !conditions?.some((c) => c.member === binding.from_condition && c.compare === publishedLabel("compare", "identity"))) problem(key, record.member, "context_from_condition_invalid", binding.from_condition);
    if (binding.from_match !== undefined) {
      if (!within(binding.from_match)) problem(key, record.member, "context_from_match_missing", binding.from_match);
      else if (!(s.match_on ?? []).includes(binding.from_match)) problem(key, record.member, "context_from_match_not_matched", binding.from_match);
    }
    const from = document.members.find((m) => m.member === binding.from);
    if (from && !from.required && !manifest.vocabularies.when_absent.includes(binding.when_absent)) {
      problem(key, record.member, "context_absence_unstated", binding);
    }
  }
}

// search-each stands only on a from_match binding, and only where the supplier's input it binds has an
// identity source of its own: that list is read and the source is read once for each of its records.
// first_value, a non-empty text, stands only beside search-each: that value is read first.
function checkSearchEach(documents, key, member, source, problem) {
  const label = publishedLabel("when_absent", "search-each");
  for (const binding of source?.context ?? []) {
    if (binding.first_value !== undefined && (binding.when_absent !== label || binding.first_value.length === 0)) problem(key, member, "search_each_first_invalid", binding);
    if (binding.when_absent !== label) continue;
    const supplied = documents.get(source.operation)?.members.find((m) => m.member === binding.input);
    if (binding.from_match === undefined || supplied?.kind !== recordKind("record_identity")) problem(key, member, "when_absent_search_each_invalid", binding);
  }
}

function checkProducerContext(producer, op, document, key, record, manifest, problem) {
  const producerInputs = new Set(inputsOf(producer.contract).map((i) => i.member));
  const consumerInputs = consumerInputsOf(document);
  const context = record.source.context ?? [];
  for (const binding of context) {
    if (!acceptsKeys(manifest.objects.runtime_binding, binding)) problem(key, record.member, "runtime_context_binding_invalid", binding);
    if (!producerInputs.has(binding.input)) problem(key, record.member, "runtime_context_producer_input_missing", binding);
    if (!consumerInputs.has(binding.from)) problem(key, record.member, "runtime_context_consumer_input_missing", binding);
    const from = document.members.find((m) => m.member === binding.from);
    if (from && !from.required && binding.when_absent === undefined) problem(key, record.member, "context_absence_unstated", binding);
  }
  for (const [made, here] of sharedPath(producer, op)) {
    if (!context.some((b) => b.input === `${PARAMETERS.path}:${made}` && b.from === `${PARAMETERS.path}:${here}`)) {
      problem(key, record.member, "runtime_context_shared_input_unbound", `${producer.key} ${PARAMETERS.path}:${made}`);
    }
  }
}

function checkHandover(corpus, key, op, record, entry, manifest, problem) {
  const producer = corpus.operations.get(entry.operation);
  if (!producer) return;
  if (isElementReturn(entry.returns)) {
    if (!record.many) problem(key, record.member, "handover_elements_without_many", { operation: entry.operation, returns: entry.returns });
    else if (!producerReturnsElements(producer.contract, entry.returns)) problem(key, record.member, "handover_returns_missing", { operation: entry.operation, returns: entry.returns });
  } else if (!producerReturns(producer.contract, entry.returns)) problem(key, record.member, "handover_returns_missing", { operation: entry.operation, returns: entry.returns });
  const consumerInputs = new Set(inputsOf(op.contract).map((i) => i.member));
  const producerInputs = new Set(inputsOf(producer.contract).map((i) => i.member));
  const allowed = shapeKeys(manifest.objects.hand_over);
  for (const k of Object.keys(entry)) if (!allowed.has(k)) problem(key, record.member, "handover_key_unknown", k);
  const { nested, inputs: candidates } = handoverCandidates(producer, op, record.member);
  const otherKind = otherKindHandover(corpus, producer, op, record);
  if (otherKind) problem(key, record.member, "handover_other_item_type", { operation: entry.operation, ...otherKind });
  const bound = new Set();
  for (const binding of entry.context ?? []) {
    if (!acceptsKeys(manifest.objects.producer_binding, binding)) problem(key, record.member, "handover_binding_invalid", binding);
    if (!consumerInputs.has(binding.input) || binding.input === record.member) problem(key, record.member, "handover_binding_input_missing", { operation: entry.operation, ...binding });
    if (!producerInputs.has(binding.from_producer)) problem(key, record.member, "handover_binding_source_missing", { operation: entry.operation, ...binding });
    if (bound.has(binding.input)) problem(key, record.member, "handover_binding_duplicate", binding);
    bound.add(binding.input);
  }
  if (entry.context?.length === 0) problem(key, record.member, "handover_context_empty", entry.operation);
  if (entry.unbound?.length === 0) problem(key, record.member, "handover_unbound_empty", entry.operation);
  if (!nested && (entry.context ?? []).length && !rulingById(entry.basis)) problem(key, record.member, "handover_binding_without_ruling", entry.operation);
  if (entry.basis !== undefined && (!(handoverRulingIds.has(entry.basis)) || entry.reason !== rulingById(entry.basis)?.reason)) {
    problem(key, record.member, "handover_basis_invalid", entry.basis);
  }
  const unbound = new Set();
  for (const item of entry.unbound ?? []) {
    if (!acceptsKeys(manifest.objects.unbound, item) || !manifest.vocabularies.unbound_why.includes(item.why)) problem(key, record.member, "handover_unbound_invalid", item);
    if (item.why !== unboundReason(nested)) problem(key, record.member, "handover_unbound_why_mismatch", item);
    if (!consumerInputs.has(item.input)) problem(key, record.member, "handover_unbound_input_missing", item);
    if (bound.has(item.input)) problem(key, record.member, "handover_bound_and_unbound", item.input);
    unbound.add(item.input);
  }
  for (const input of candidates) {
    if (!bound.has(input) && !unbound.has(input)) problem(key, record.member, "handover_input_unaccounted", { operation: entry.operation, input });
  }
}

function producerReturns(contract, returns) {
  if (!returns) return false;
  if (returns.startsWith(RESPONSE)) {
    const name = returns.slice(RESPONSE.length);
    return successVariants(contract).some((variant) => variant.members?.some((member) => member.name === name));
  }
  if (returns.startsWith(HEADER)) {
    const name = returns.slice(HEADER.length).toLowerCase();
    return successVariants(contract).some((variant) => variant.headers?.members?.some((h) => h.name.toLowerCase() === name)) ||
      readsOf(contract).some((read) => typeof read.target?.header === "string" && read.target.header.toLowerCase() === name);
  }
  return false;
}

// A hand-over to an input that takes many identities may name a member of each element of a
// top-level array of the producer's success response: response:<array>[].<member>. Handles never
// take this form; producerReturns stays limited to top-level members and headers.
const isElementReturn = (returns) => typeof returns === "string" && returns.startsWith(RESPONSE) && returns.includes(ARRAY);

function producerReturnsElements(contract, returns) {
  const rest = returns.slice(RESPONSE.length);
  const at = rest.indexOf(`${ARRAY}${DOT}`);
  if (at <= 0) return false;
  const arrayName = rest.slice(0, at);
  const memberName = rest.slice(at + ARRAY.length + DOT.length);
  if (!memberName || memberName.includes(ARRAY)) return false;
  return successVariants(contract).some((variant) => variant.members?.some((member) =>
    member.name === arrayName && member.type === "array" && member.items?.type === "object" &&
    member.items.members?.some((element) => element.name === memberName && element.type !== "array" && element.type !== "object")));
}

// A held_by entry names another live list whose records are this identity's records: the list
// is the producer's only list, at the entry's records, and holds the identity and name members.
function checkHeld(corpus, documents, key, op, record, entry, manifest, problem) {
  const allowed = shapeKeys(manifest.objects.held_records);
  for (const k of Object.keys(entry)) if (!allowed.has(k)) problem(key, record.member, "held_key_unknown", k);
  const holder = corpus.live.get(entry.operation);
  if (!holder || holder.contract.method !== CONFIG.operations.list_method || entry.operation === record.source.operation) {
    return problem(key, record.member, "held_holder_invalid", entry.operation);
  }
  const lists = documents.get(entry.operation)?.lists ?? [];
  if (lists.length !== 1 || lists[0].records !== entry.records) problem(key, record.member, "held_list_mismatch", { operation: entry.operation, records: entry.records });
  const records = recordsFromPath(holder.contract, entry.records);
  const within = (member) => records && member?.startsWith(records.prefix) && recordMember(records, member.slice(records.prefix.length));
  if (!within(entry.identity)) problem(key, record.member, "held_identity_missing", { operation: entry.operation, identity: entry.identity });
  if (entry.name !== undefined && entry.name !== null && !within(entry.name)) problem(key, record.member, "held_name_missing", { operation: entry.operation, name: entry.name });
  const consumerInputs = new Set(inputsOf(op.contract).map((i) => i.member));
  const holderInputs = new Set(inputsOf(holder.contract).map((i) => i.member));
  const bound = new Set();
  for (const binding of entry.context ?? []) {
    if (!acceptsKeys(manifest.objects.producer_binding, binding)) problem(key, record.member, "held_binding_invalid", binding);
    if (!consumerInputs.has(binding.input) || binding.input === record.member) problem(key, record.member, "held_binding_input_missing", { operation: entry.operation, ...binding });
    if (!holderInputs.has(binding.from_producer)) problem(key, record.member, "held_binding_source_missing", { operation: entry.operation, ...binding });
    if (bound.has(binding.input)) problem(key, record.member, "held_binding_duplicate", binding);
    bound.add(binding.input);
  }
  if (entry.context?.length === 0) problem(key, record.member, "held_context_empty", entry.operation);
  const ruling = rulingById(entry.basis);
  if (!ruling || entry.reason !== ruling.reason) problem(key, record.member, "held_basis_invalid", entry.basis);
}

// composed names the members of the selected record whose values, joined by the separator, are
// the value sent: at least two parts, each a member of the source's records, and a non-empty separator.
function checkComposed(corpus, key, record, manifest, problem) {
  const composed = record.source.composed;
  const allowed = shapeKeys(manifest.objects.composed_identity);
  for (const k of Object.keys(composed ?? {})) if (!allowed.has(k)) problem(key, record.member, "composed_key_unknown", k);
  if (typeof composed?.separator !== "string" || composed.separator.length === 0) problem(key, record.member, "composed_separator_invalid", composed?.separator);
  const parts = Array.isArray(composed?.parts) ? composed.parts : [];
  if (parts.length < 2) problem(key, record.member, "composed_parts_too_few", parts.length);
  const supplier = corpus.operations.get(record.source.operation);
  const records = supplier && recordsFromPath(supplier.contract, record.source.records);
  for (const part of parts) {
    if (typeof part !== "string" || !records || !part.startsWith(records.prefix) || !recordMember(records, part.slice(records.prefix.length))) {
      problem(key, record.member, "composed_part_missing", part);
    }
  }
}

// identity_part says the value sent is the path of a URL member of the selected record, from one
// path segment on: a string member of the source's records, a segment index of at least 1 and a
// URL scheme the value must have. It replaces composed, so a source carries at most one of them.
function checkIdentityPart(corpus, key, member, source, problem) {
  const part = source.identity_part;
  const supplier = corpus.operations.get(source.operation);
  const records = supplier && recordsFromPath(supplier.contract, source.records);
  const named = typeof part?.member === "string" && records && part.member.startsWith(records.prefix) ? recordMember(records, part.member.slice(records.prefix.length)) : undefined;
  if (named?.type !== "string") problem(key, member, "identity_part_member_missing", part?.member);
  const plain = part?.path_from !== undefined;
  if (plain === (part?.url_path_from !== undefined || part?.url_scheme !== undefined)) return problem(key, member, "identity_part_form_invalid", part);
  const index = plain ? part.path_from : part.url_path_from;
  if (!Number.isSafeInteger(index) || index < 1) problem(key, member, "identity_part_index_invalid", index);
  if (!plain && (typeof part.url_scheme !== "string" || !/^[a-z][a-z0-9+.-]*$/.test(part.url_scheme))) problem(key, member, "identity_part_scheme_invalid", part.url_scheme);
  if (source.composed !== undefined) problem(key, member, "identity_part_with_composed");
}

// The array element a member sits in ("" outside any array): a member of a default's parts, when
// or identity_from sits outside any array or in the defaulted member's own element.
const elementOf = (member) => (member.includes(ARRAY) ? member.slice(0, member.lastIndexOf(ARRAY) + ARRAY.length) : "");
const sameElement = (member, record) => elementOf(member) === "" || elementOf(member) === elementOf(record.member);

// A person input's default reads one record of a list, the record whose identity is identity_from's
// value, and joins its parts: required inputs of the request (as in from_inputs), literal texts and
// string fields of that record, at least one of them a field. With when, it applies only once the
// named sibling was resolved through a list of resolved_by.
function checkPersonDefault(corpus, documents, key, record, document, inputs, manifest, problem) {
  const d = record.default;
  const source = d.record.source;
  checkIdentity(corpus, key, { member: record.member, basis: record.basis, source }, document, manifest, problem);
  checkSearchEach(documents, key, record.member, source, problem);
  if (!(documents.get(source.operation)?.lists ?? []).some((l) => l.records === source.records)) problem(key, record.member, "list_entry_missing");
  if (source.composed !== undefined || source.identity_part !== undefined || source.match !== undefined) problem(key, record.member, "person_default_record_invalid");
  const from = inputs.find((input) => input.member === d.record.identity_from);
  if (!from?.required || from.member === record.member || !sameElement(from.member, record)) problem(key, record.member, "person_default_identity_from_invalid", d.record.identity_from);
  if (d.when !== undefined) {
    const sibling = document.members.find((other) => other.member === d.when.member);
    const resolves = sibling !== undefined && sibling.member !== record.member && sibling.kind === recordKind("record_person")
      && personSources({ lookup: sibling.lookup }).some((s) => s.operation === d.when.resolved_by);
    if (!resolves || !sameElement(sibling.member, record)) problem(key, record.member, "person_default_when_invalid", d.when);
  }
  const supplier = corpus.operations.get(source.operation);
  const records = supplier && recordsFromPath(supplier.contract, source.records);
  if (d.parts.length < 2) problem(key, record.member, "person_default_parts_too_few", d.parts.length);
  let fields = 0;
  for (const part of d.parts) {
    if (typeof part === "string") {
      const input = inputs.find((candidate) => candidate.member === part);
      if (!input?.required || part === record.member || !sameElement(part, record)) problem(key, record.member, "person_default_part_invalid", part);
    } else if (part.literal !== undefined) {
      if (part.literal.length === 0) problem(key, record.member, "person_default_part_invalid", part);
    } else {
      fields += 1;
      const named = records && part.field.startsWith(records.prefix) ? recordMember(records, part.field.slice(records.prefix.length)) : undefined;
      if (named?.type !== "string") problem(key, record.member, "person_default_part_invalid", part);
    }
  }
  if (fields === 0) problem(key, record.member, "person_default_without_field");
  if (d.separator.length === 0) problem(key, record.member, "person_default_separator_invalid");
}

// from_inputs joins other required inputs of the same request: at least two parts, none of them the
// record's own member, each a required input of the operation, and a non-empty separator.
function checkFromInputs(key, record, inputs, problem) {
  const parts = Array.isArray(record.source?.parts) ? record.source.parts : [];
  if (parts.length < 2) problem(key, record.member, "from_inputs_parts_too_few", parts.length);
  for (const part of parts) {
    const input = inputs.find((candidate) => candidate.member === part);
    if (!input || part === record.member || !input.required) problem(key, record.member, "from_inputs_part_invalid", part);
  }
  if (typeof record.source?.separator !== "string" || record.source.separator.length === 0) problem(key, record.member, "from_inputs_separator_invalid", record.source?.separator);
}

const consumerInputsOf = (document) => new Set(document.members.map((m) => m.member));

function checkSameRecord(corpus, key, record, document, problem) {
  const anchor = document.members.find((m) => m.member === record.source?.input);
  if (!anchor || anchor.kind !== recordKind("record_identity")) return problem(key, record.member, "same_record_anchor_not_identity");
  if (record.required && !anchor.required && typeof record.source.when_anchor_absent !== "object") {
    problem(key, record.member, "same_record_anchor_optional", anchor.member);
  }
  if (!anchor.required && record.source.when_anchor_absent === undefined) problem(key, record.member, "same_record_absence_unstated");
  if (record.source.allowed?.enum_ref !== undefined && !corpus.enumIds.has(record.source.allowed.enum_ref)) {
    problem(key, record.member, "enum_missing", record.source.allowed.enum_ref);
  }
  const supplier = corpus.operations.get(anchor.source.operation);
  const records = recordsFromPath(supplier.contract, anchor.source.records);
  const member = record.source.record_member;
  if (!records || !member?.startsWith(records.prefix) || !recordMember(records, member.slice(records.prefix.length))) {
    problem(key, record.member, "same_record_member_missing");
  }
}
