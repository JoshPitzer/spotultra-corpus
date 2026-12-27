import { checkNames, say } from "../diagnostics.mjs";
import { fieldOf } from "../corpus/json-values.mjs";
import { itemDefinitionFile, operationIdentity, partContentFiles } from "../corpus/layout.mjs";
import { diagnostic, failure, shown } from "./failure.mjs";

export const documentsCheck = { name: checkNames.documents, run };

function run(corpus) {
  return [
    ...invalidJson(corpus),
    ...targets(corpus).flatMap((target) => [
      ...mismatches(corpus, target.file, target.header, "document_header_mismatch"),
      ...mismatches(corpus, target.file, target.identity, "document_identity_mismatch"),
    ]),
  ];
}

function invalidJson(corpus) {
  const described = corpus.itemDefinitions.flatMap(({ folder }) => partContentFiles(corpus, folder));
  const files = new Set([...corpus.tree.files().filter((file) => file.endsWith(".json")), ...described]);
  return [...files].filter((file) => corpus.isInvalidJson(file)).map((file) => diagnostic("json_invalid", file));
}

const targetsIn = (folder, headers, identity) =>
  Object.entries(headers).map(([name, header]) => ({ file: `${folder}/${name}`, header, identity }));

function targets(corpus) {
  const { config } = corpus;
  return [
    ...Object.entries(config.root.headers).map(([file, header]) => ({ file, header, identity: {} })),
    ...corpus.operations.flatMap((operation) =>
      targetsIn(operation.folder, config.operation.headers, operationIdentity(config, operation)),
    ),
    { file: config.items.index, header: config.items.headers.index, identity: {} },
    ...corpus.itemDefinitions.flatMap(({ folder, id }) => {
      const identity = { [config.items.keys.id]: Number(id) };
      return [
        { file: itemDefinitionFile(config, folder), header: config.items.headers.definition, identity },
        ...partContentFiles(corpus, folder).map((file) => ({ file, header: config.items.headers.content, identity })),
      ];
    }),
    ...corpus.enums.flatMap(({ folder, id }) => targetsIn(folder, config.enum.headers, { [config.enum.identity_key]: Number(id) })),
  ];
}

function mismatches(corpus, file, expected, code) {
  const document = corpus.json(file);
  if (document === undefined) return [];
  return Object.entries(expected)
    .filter(([key, value]) => fieldOf(document, key) !== value)
    .map(([key, value]) => failure(code, file, say("field_expected", { key, value: shown(fieldOf(document, key)), expected: shown(value) })));
}
