import { planeOf } from "../config.mjs";
import { pinOperation } from "../spec/pin.mjs";

export function pinOperations(workspace, pins) {
  const { config } = workspace;
  for (const pinned of pins) {
    const [directory, id] = pinned.split("/");
    const plane = planeOf(config, directory);
    const specPath = workspace.index.ids[directory][id].path;
    if (!workspace.specs.has(specPath)) continue;
    const document = pinOperation(workspace.original.get(specPath), workspace.specs.get(specPath), { plane: plane.name, id, suffix: config.authoring.pinSuffix, keys: config.authoring.operationKeys });
    workspace.specs.set(specPath, document);
  }
}
