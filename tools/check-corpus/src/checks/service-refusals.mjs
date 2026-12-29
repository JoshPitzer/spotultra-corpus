import { checkNames } from "../diagnostics.mjs";
import { contractFile } from "../corpus/layout.mjs";
import { diagnostic, failure } from "./failure.mjs";
import { shapeOf } from "./shape.mjs";

export const serviceRefusalsCheck = { name: checkNames.serviceRefusals, run };

function run(corpus) {
  const settings = corpus.config.service_refusals;
  return corpus.operations.flatMap((operation) => {
    const file = `${operation.folder}/${settings.value_source}`;
    const document = corpus.json(file);
    const entries = document?.[settings.key];
    if (entries === undefined) return [];
    if (!Array.isArray(entries)) return [diagnostic("service_refusal_shape", file, { key: settings.key })];
    const contract = corpus.json(contractFile(corpus.config, operation.folder));
    return entries.flatMap((entry, position) => {
      const location = `${settings.key}[${position}]`;
      const shape = shapeOf(entry, settings.entry, location, settings, corpus.config.shape_types);
      if (shape.length > 0) return shape.map((message) => failure("service_refusal_shape", file, message));
      const member = entry[settings.member];
      if (corpus.members.resolveMember(contract, member).length > 0) return [];
      return [diagnostic("service_refusal_member_unknown", file, { location, key: settings.member, member })];
    });
  });
}
