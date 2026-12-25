import { checkNames, say } from "../diagnostics.mjs";
import { compareFolder } from "../corpus/folder-contents.mjs";
import { contentItems, enumFiles, itemFiles, operationFiles, registerFile } from "../corpus/layout.mjs";
import { retiredOperations } from "../corpus/retired.mjs";
import { diagnostic, failure } from "./failure.mjs";

export const fileSetCheck = { name: checkNames.fileSet, run };

function run(corpus) {
  return [...contentFailures(corpus), ...planeFailures(corpus), ...enumFailures(corpus), ...itemFailures(corpus)];
}

function contentFailures(corpus) {
  return contentItems(corpus.config)
    .filter(({ item, type }) => corpus.tree.typeOf(item) !== type)
    .map(({ item, type }) => diagnostic("content_missing", item, { type }));
}

function withSearchLabels(corpus, folder, comparison) {
  const { folder: labels, label_file: labelFile, index } = corpus.config.operation.search_labels;
  const label = new RegExp(labelFile, "u");
  const unexpected = comparison.unexpected.flatMap((entry) => {
    if (entry === `${folder}/${index}` && corpus.tree.typeOf(entry) === "file") return [];
    if (entry !== `${folder}/${labels}` || corpus.tree.typeOf(entry) !== "directory") return [entry];
    return corpus.tree.childrenOf(entry).filter((child) => child.type !== "file" || !label.test(child.name)).map((child) => child.path);
  });
  return { ...comparison, unexpected };
}

const folderFailures = (comparison, missingCode, unexpectedCode) => [
  ...comparison.missing.map((file) => failure(missingCode, file, say("file_missing"))),
  ...comparison.unexpected.map((entry) => failure(unexpectedCode, entry, say("unexpected_entry"))),
];

function planeFailures(corpus) {
  const { config, tree } = corpus;
  const strays = config.planes.flatMap((plane) =>
    tree
      .childrenOf(plane.directory)
      .filter((entry) => entry.type !== "directory" || !corpus.isNumericName(entry.name))
      .map((entry) => diagnostic("plane_entry_unexpected", entry.path)),
  );
  const files = operationFiles(config);
  const absent = config.retirement.absent_files;
  const retiredFiles = files.filter((file) => !absent.includes(file));
  const retired = retiredOperations(corpus);
  const contents = corpus.operations.flatMap((operation) =>
    retired.has(operation.folder)
      ? retiredFailures(withSearchLabels(corpus, operation.folder, compareFolder(tree, operation.folder, retiredFiles, absent.filter((file) => tree.typeOf(`${operation.folder}/${file}`) !== undefined))), operation.folder, absent)
      : folderFailures(withSearchLabels(corpus, operation.folder, compareFolder(tree, operation.folder, files)), "operation_file_missing", "operation_entry_unexpected"),
  );
  return [...strays, ...contents];
}

function retiredFailures(comparison, folder, absent) {
  const present = new Set(absent.map((file) => `${folder}/${file}`));
  return [
    ...folderFailures({ missing: comparison.missing, unexpected: comparison.unexpected.filter((entry) => !present.has(entry)) }, "operation_file_missing", "operation_entry_unexpected"),
    ...comparison.unexpected.filter((entry) => present.has(entry)).map((entry) => diagnostic("retired_file_present", entry)),
  ];
}

function enumFailures(corpus) {
  const { config, tree } = corpus;
  const directory = config.enum.directory;
  const register = registerFile(config);
  const withinEnums = register.startsWith(directory + "/");
  const missingRegister = tree.typeOf(register) === "file" ? [] : [failure("enum_file_missing", register, say("file_missing"))];
  if (tree.typeOf(directory) !== "directory") return withinEnums ? [] : missingRegister;
  const unexpected = (entry) => {
    if (entry.type === "file" && entry.path === register) return [];
    if (entry.type === "directory" && register.startsWith(entry.path + "/")) return tree.childrenOf(entry.path).flatMap(unexpected);
    return [diagnostic("enum_entry_unexpected", entry.path)];
  };
  const strays = tree.childrenOf(directory)
    .filter((entry) => !(entry.type === "directory" && corpus.isNumericName(entry.name)))
    .flatMap(unexpected);
  const files = enumFiles(config);
  const contents = corpus.enums.flatMap((enumeration) =>
    folderFailures(compareFolder(tree, enumeration.folder, files), "enum_file_missing", "enum_entry_unexpected"),
  );
  return [...strays, ...missingRegister, ...contents];
}

function itemFailures(corpus) {
  const { config: { items }, tree } = corpus;
  const folders = corpus.itemDefinitions.map(({ folder }) => folder);
  const expected = new Set([items.index, items.definitions, ...folders]);
  return [
    ...(tree.typeOf(items.index) === "file" ? [] : [failure("item_file_missing", items.index, say("file_missing"))]),
    ...[items.directory, items.definitions].flatMap((directory) => tree.childrenOf(directory)).filter((entry) => !expected.has(entry.path)).map((entry) => diagnostic("item_entry_unexpected", entry.path)),
    ...folders.flatMap((folder) => folderFailures(compareFolder(tree, folder, itemFiles(corpus, folder)), "item_file_missing", "item_entry_unexpected")),
  ];
}
