import { cardFile } from "../cards/cards.mjs";
import { longDate } from "../cards/dates.mjs";
import { contractOf, joinList } from "../cards/replacements.mjs";
import { rewriteCard } from "../cards/rewrite.mjs";
import { replaceParagraph, replaceSection } from "../cards/sections.mjs";
import { deprecationMarkerOf, replacementIds } from "../request/deprecation.mjs";
import { fill } from "../template.mjs";

function replacementText(workspace, replacedBy, rules) {
  return joinList(replacedBy.map((planeId) => fill(rules.replacement, { planeId, operation: contractOf(workspace, planeId).operation })), rules);
}

function paragraphOf(workspace, request, rules) {
  const statement = request.date ? fill(rules.dated, { date: longDate(request.date, workspace.config.cards.dates) }) : rules.undated;
  const replacements = replacementIds(request);
  if (!replacements.length) return fill(rules.unreplaced, { statement });
  return fill(rules.sentence, { statement, replacements: replacementText(workspace, replacements, rules) });
}

// The index entry gains the marker after `path` and `last_updated`, replacing the one an earlier run wrote.
function markIndex(workspace, plane, id, marker) {
  const { key } = workspace.config.deprecation.marker;
  const entries = workspace.index.ids[plane];
  const ids = { ...workspace.index.ids, [plane]: { ...entries, [id]: { ...entries[id], [key]: marker } } };
  workspace.index = { ...workspace.index, ids };
}

export function deprecateOperation({ workspace, request, plane, written }) {
  const cards = workspace.config.cards;
  const rules = cards.deprecation;
  const folder = workspace.folder(plane.directory, request.id);
  const paragraph = paragraphOf(workspace, request, rules);
  markIndex(workspace, plane.directory, request.id, deprecationMarkerOf(request, workspace.config.deprecation.marker));
  rewriteCard(written, cardFile(folder, rules.card, cards), (body) => replaceParagraph(body, rules.heading, rules.marker, paragraph));
  const evidence = [request.basis, "", ...request.sources.map((source) => fill(cards.citation, { source }))].join("\n");
  rewriteCard(written, cardFile(folder, cards.evidenceCard, cards), (body) => replaceSection(body, rules.evidenceHeading, evidence));
  return { id: request.id, plane: plane.directory, action: workspace.config.request.actions[request.action].outcome, date: request.date, replacedBy: replacementIds(request) };
}
