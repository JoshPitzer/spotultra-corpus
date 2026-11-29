import path from "node:path";
import { saveEnums } from "../corpus/enum-files.mjs";

export function saveWorkspace(workspace, sink) {
  const { root, config } = workspace;
  for (const [specPath, document] of workspace.specs) {
    if (JSON.stringify(document) !== JSON.stringify(workspace.original.get(specPath))) sink.text(path.join(root, specPath), workspace.specText(specPath));
  }
  sink.json(path.join(root, config.corpus.index), workspace.index);
  sink.json(path.join(root, config.corpus.routing), workspace.routing);
  saveEnums(workspace.enums, sink);
}
