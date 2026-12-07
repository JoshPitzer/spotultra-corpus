import path from "node:path";
import { cardFile } from "../cards/cards.mjs";
import { contractOf } from "../cards/replacements.mjs";
import { retiredBody, retirementValues } from "../cards/retirement.mjs";
import { rewriteCard } from "../cards/rewrite.mjs";
import { markerOf } from "../request/retirement.mjs";
import { fill } from "../template.mjs";

function factsOf(workspace, marker, rules) {
  const { fields, replacement_fields: entryFields, no_replacement_fields: noneFields } = rules;
  const replaced = marker[fields.replaced_by] !== undefined;
  const replacements = (marker[fields.replaced_by] ?? []).map((entry) => {
    const planeId = entry[entryFields.operation];
    const contract = contractOf(workspace, planeId);
    return { planeId, operation: contract.operation, plane: contract.plane, id: contract.spotultra_id, ...(entry[entryFields.when] === undefined ? {} : { when: entry[entryFields.when] }) };
  });
  return { removedOn: marker[fields.removed_on], evidence: marker[fields.evidence], replaced, replacements, reason: marker[fields.no_replacement]?.[noneFields.reason] };
}

// A retired operation is no longer deprecated: its deprecation marker, if any, gives way to the retirement marker.
function markIndex(workspace, plane, id, marker) {
  const { key } = workspace.config.retirement.marker;
  const entries = workspace.index.ids[plane];
  const { [workspace.config.deprecation.marker.key]: _deprecated, ...entry } = entries[id];
  const ids = { ...workspace.index.ids, [plane]: { ...entries, [id]: { ...entry, [key]: marker } } };
  workspace.index = { ...workspace.index, ids };
}

function writeRetiredCards({ workspace, plane, id, facts, written }) {
  const { config } = workspace;
  const folder = workspace.folder(plane.directory, id);
  const contract = contractOf(workspace, `${plane.directory}/${id}`);
  const specSource = fill(config.cards.evidence.spec, { spec: workspace.index.ids[plane.directory][id].path, key: config.authoring.operationKeys.id, id, plane: plane.name });
  for (const card of config.retirement.cards) {
    rewriteCard(written, cardFile(folder, card, config.cards), (body, frontMatter) => retiredBody(card, contract, retirementValues({ facts, frontMatter, specSource, config }), config));
  }
  return config.retirement.cards;
}

export function retireOperation({ workspace, request, plane, written }) {
  const { config } = workspace;
  const rules = config.retirement.marker;
  const already = workspace.index.ids[plane.directory][request.id][rules.key] !== undefined;
  const marker = markerOf(request, rules.fields);
  const facts = factsOf(workspace, marker, rules);
  markIndex(workspace, plane.directory, request.id, marker);
  const folder = workspace.folder(plane.directory, request.id);
  for (const file of config.retirement.removedFiles) written.remove(path.join(folder, config.corpus[file]));
  const cards = already ? [] : writeRetiredCards({ workspace, plane, id: request.id, facts, written });
  return { id: request.id, plane: plane.directory, action: config.request.actions[request.action].outcome, replacedBy: facts.replacements.map((entry) => entry.planeId), cards };
}
