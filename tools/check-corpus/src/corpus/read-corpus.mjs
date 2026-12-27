import { contractMembers } from "./contract-members.mjs";
import { readContentTree } from "./content-tree.mjs";
import { createDocumentStore } from "./documents.mjs";
import { contentItems, sourceRoot } from "./layout.mjs";
import { createLocalOnly } from "./local-only.mjs";
import { createPathProbe } from "./repository-paths.mjs";

export function readCorpus(root, config) {
  const isLocalOnly = createLocalOnly(config);
  const items = [...contentItems(config).map(({ item }) => item), ...config.root.optional_files];
  if (!config.enum.register.startsWith(config.enum.directory + "/")) items.push(config.enum.register);
  const tree = readContentTree(root, items, isLocalOnly);
  const sourceTree = readContentTree(root, [sourceRoot(config)], isLocalOnly);
  const exceptionTree = readContentTree(root, [config.source_requirements.exceptions_file], isLocalOnly);
  const numeric = new RegExp(config.numeric_name);
  const isNumericName = (name) => numeric.test(name);
  const numericFolders = (directory) =>
    tree.childrenOf(directory).filter((entry) => entry.type === "directory" && isNumericName(entry.name));
  return {
    config,
    members: contractMembers(config.operation.contract_keys),
    tree,
    ...createDocumentStore(root, tree),
    sources: { files: sourceTree.files, ...createDocumentStore(root, sourceTree) },
    exceptions: createDocumentStore(root, exceptionTree),
    typeInRepository: createPathProbe(root, isLocalOnly),
    isNumericName,
    operations: config.planes.flatMap((plane) =>
      numericFolders(plane.directory).map((entry) => ({ plane, id: entry.name, folder: entry.path })),
    ),
    enums: numericFolders(config.enum.directory).map((entry) => ({ id: entry.name, folder: entry.path })),
    itemDefinitions: numericFolders(config.items.definitions).map((entry) => ({ id: entry.name, folder: entry.path })),
  };
}
