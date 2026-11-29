import { checkNames, say } from "../../diagnostics.mjs";
import { definitionType, enumDefinitions } from "../../corpus/inventory.mjs";
import { findKey } from "../../corpus/json-values.mjs";
import { diagnostic, failure, shown } from "../failure.mjs";

export const enumRefsCheck = { name: checkNames.enumRefs, run };

function run(corpus) {
  const definitions = enumDefinitions(corpus);
  const { contract, enum_ref_files: files } = corpus.config.operation;
  return corpus.operations.flatMap((operation) =>
    files.flatMap((name) => {
      const file = `${operation.folder}/${name}`;
      return findKey(corpus.json(file), corpus.config.enum.ref_key).flatMap(({ location, value, holder }) => {
        if (!definitions.has(value)) return [diagnostic("enum_ref_unknown", file, { ref: corpus.config.enum.ref_key, value: shown(value), location })];
        const definition = definitions.get(value);
        if (name !== contract || definition === undefined || corpus.members.memberType(holder) === definitionType(definition, corpus.config.enum.definition_keys)) return [];
        const message = say("enum_ref_type", { location, type: shown(corpus.members.memberType(holder)), value, expected: shown(definitionType(definition, corpus.config.enum.definition_keys)) });
        return [failure("enum_ref_type_mismatch", file, message)];
      });
    }),
  );
}
