import { fieldOf } from "./json-values.mjs";

export const planeByName = (config, name) => config.planes.find((plane) => plane.name === name);

export const planeByDirectory = (config, directory) => config.planes.find((plane) => plane.directory === directory);

export const contentItems = (config) => [
  ...config.root.files.map((item) => ({ item, type: "file" })),
  ...[config.enum.directory, config.items.directory, ...config.planes.map((plane) => plane.directory)].map((item) => ({ item, type: "directory" })),
];

export const sourceRoot = (config) => config.sources.prefix.replace(/\/$/, "");

export const cardFile = (config, card) => `${card}${config.operation.card_extension}`;

export const operationFiles = (config) => [
  ...config.operation.files,
  ...config.operation.cards.map((card) => cardFile(config, card)),
];

export const operationIdentity = (config, operation) => ({
  [config.operation.identity_keys.plane]: operation.plane.name,
  [config.operation.identity_keys.id]: operation.id,
});

export const enumFiles = (config) => [config.enum.definition, config.enum.mapping];

export const definitionFile = (config, folder) => `${folder}/${config.enum.definition}`;

export const mappingFile = (config, folder) => `${folder}/${config.enum.mapping}`;

export const registerFile = (config) => config.enum.register;

export const itemDefinitionFile = (config, folder) => `${folder}/${config.items.definition}`;

export const itemFiles = (corpus, folder) => [corpus.config.items.definition, corpus.config.items.evidence, ...describedFiles(corpus, folder)];

export const partContentFiles = (corpus, folder) => describedFiles(corpus, folder).map((file) => `${folder}/${file}`);

function describedFiles(corpus, folder) {
  const { keys, part_directory: directory } = corpus.config.items;
  const parts = fieldOf(corpus.json(itemDefinitionFile(corpus.config, folder)), keys.parts);
  if (!Array.isArray(parts)) return [];
  return parts.filter((part) => fieldOf(part, keys.described) === true).map((part) => `${directory}/${fieldOf(part, keys.path)}`);
}

export const contractFile = (config, folder) => `${folder}/${config.operation.contract}`;

export const valueDirectoryFile = (config, folder) => `${folder}/${config.operation.value_directory}`;

export const executionIdentityFile = (config, folder) => `${folder}/${config.operation.execution_identity}`;
