import { setUsage, usageOf } from "../corpus/enum-usage.mjs";
import { setIndexEntry } from "../corpus/index-file.mjs";

export function registerOperation({ workspace, plane, id, step, contract }) {
  const { config } = workspace;
  const planes = config.corpus.planes.map((candidate) => candidate.directory);
  const deprecation = config.deprecation.marker.key;
  const marker = workspace.index.ids[plane.directory]?.[id]?.[deprecation];
  const entry = { path: step.specPath, last_updated: step.provenance.committed, ...(marker === undefined ? {} : { [deprecation]: marker }) };
  workspace.index = setIndexEntry(workspace.index, plane.directory, id, entry, planes);
  setUsage(workspace.enums, `${plane.directory}/${id}`, usageOf(contract, config.contract.parameterSections), planes);
}
