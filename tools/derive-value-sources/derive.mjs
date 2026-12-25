import path from "node:path";
import { publishedLabel, recordKind } from "./published-labels.mjs";
import { fill } from "../shared/template.mjs";
import { attachLists } from "./child-lists.mjs";
import { choicesOf } from "./choices.mjs";
import { classify } from "./classification.mjs";
import { contentPairings, getPlacesOf } from "./content.mjs";
import { inputsOf, isAdminPath, segmentsOf } from "./contract.mjs";
import { completePersons } from "./forms.mjs";
import { completeHandles, completeHandoverContexts, completeIdentities } from "./handovers.mjs";
import { buildIndexes } from "./indexes.mjs";
import { attachInKind } from "./in-kind.mjs";
import { nameLists } from "./list-naming.mjs";
import { completeContexts, completeEncoded, completeHeldRecords, completeMany, completeRecordRules, completeSameRecords, completeSignInNames, completeValueNames } from "./member-details.mjs";
import { attachOmissions } from "./omissions.mjs";
import { attachRestatedInputs } from "./restated-inputs.mjs";
import { serviceRefusals } from "./rulings.mjs";
import { CONFIG } from "./settings.mjs";

export function derive(corpus, rulings, sourceSpecs, rulesName) {
  const indexes = buildIndexes(corpus);
  const getPlaces = getPlacesOf(corpus);
  const documents = new Map();
  for (const op of corpus.live.values()) {
    const contract = op.contract;
    const inputs = inputsOf(contract);
    const context = {
      corpus,
      indexes,
      rulings,
      specs: sourceSpecs,
      op,
      inputs,
      segments: segmentsOf(contract.path),
      admin: isAdminPath(contract.path),
    };
    const members = inputs.map((input) => {
      let outcome = classify(context, input);
      if ([recordKind("record_person"), recordKind("record_option")].includes(outcome.kind)) {
        const d = input.descriptor;
        const list = d.enum_ref !== undefined ? { enum_ref: d.enum_ref }
          : d.items?.enum_ref !== undefined ? { enum_ref: d.items.enum_ref, applies_to: publishedLabel("applies_to") }
          : d.type === "boolean" ? { values: [false, true] } : undefined;
        if (list) outcome = { kind: recordKind("record_fixed_values"), source: list, basis: fill(CONFIG.attribution.templates.contract_values, { value: outcome.basis }) };
      }
      if (outcome.kind === recordKind("record_option") && input.required) {
        outcome = {
          kind: recordKind("record_person"),
          basis: fill(CONFIG.attribution.templates.required_option, { value: outcome.basis }),
          reason: fill(CONFIG.records_text.required_option, { reason: outcome.reason ?? "" }).trim(),
        };
      }
      const record = { member: input.member, required: input.required, kind: outcome.kind };
      if (outcome.source !== undefined) record.source = outcome.source;
      if (outcome.accepts !== undefined) record.accepts = outcome.accepts;
      if (outcome.existing !== undefined) record.existing = outcome.existing;
      if (outcome.form !== undefined) record.form = outcome.form;
      if (outcome.alone !== undefined) record.alone = outcome.alone;
      if (outcome.gap !== undefined) record.gap = outcome.gap;
      if (outcome.lookup !== undefined) record.lookup = outcome.lookup;
      if (outcome.default !== undefined) record.default = outcome.default;
      record.basis = outcome.basis;
      if (outcome.reason !== undefined) record.reason = outcome.reason;
      if (outcome.collection !== undefined) record.collection = outcome.collection;
      if (outcome.candidates !== undefined) record.candidates = outcome.candidates;
      return record;
    });
    completeSameRecords(corpus, inputs, members);
    completeIdentities(corpus, indexes, rulings, op, members);
    completePersons(sourceSpecs.get(op.key), inputs, members);
    const choices = choicesOf(rulings, op, inputs, corpus);
    completeContexts(inputs, members, choices);
    completeMany(sourceSpecs.get(op.key), rulings, op.key, inputs, members);
    completeRecordRules(rulings, op.key, members);
    completeSignInNames(rulings, op.key, members);
    completeValueNames(corpus, rulings, members);
    completeEncoded(corpus, inputs, members);
    completeHandoverContexts(corpus, rulings, op, members);
    completeHeldRecords(rulings, op.key, members);
    completeHandles(corpus, op, members);
    const content = contentPairings(corpus, getPlaces, op, members);
    const refusals = serviceRefusals(rulings, op.key);
    documents.set(op.key, {
      document: publishedLabel("document"),
      plane: contract.plane,
      spotultra_id: contract.spotultra_id,
      rules: path.posix.basename(rulesName),
      ...(choices.length ? { choices } : {}),
      ...(content.length ? { content } : {}),
      ...(refusals.length ? { service_refusals: refusals } : {}),
      members,
    });
  }
  attachLists(corpus, indexes, rulings, documents, sourceSpecs);
  documents.naming_failures = nameLists(corpus, rulings, documents, sourceSpecs);
  attachInKind(corpus, documents, rulings);
  attachRestatedInputs(corpus, documents, sourceSpecs, rulings);
  documents.omission_failures = attachOmissions(corpus, rulings, documents, sourceSpecs);
  return documents;
}
