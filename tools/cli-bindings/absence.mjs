import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { say } from "./config.mjs";
import { readOperations } from "./operations.mjs";
import { exact } from "../shared/exact-shape.mjs";

const { corpus } = loadConfig();

export function checkAbsence(root = repositoryRoot) {
  const { read_model, read_shortcut, item_connections, read_file } = readOperations(root);
  const { ids } = readJson(path.join(root, corpus.index));
  const required = [read_model?.workspace, read_shortcut?.workspace, item_connections?.workspace];
  for (const binding of [...required, read_model?.personal, read_file?.workspace]) {
    const id = binding?.id;
    const [plane, number] = id?.split("/") ?? [];
    const entry = ids[plane]?.[number];
    if (!entry || entry.retired) throw new Error(say("absenceBindingMissing", { id }));
    const contract = readJson(path.join(root, id, corpus.contract));
    const provider = corpus.planes.find(p => p.directory === plane);
    if (contract.method !== "GET" || contract.plane !== provider?.name || contract.spotultra_id !== number) {
      throw new Error(say("absenceReadInvalid", { id }));
    }
    const variants = contract.response.variants;
    const declarations = variants.filter(v => v.lifecycle?.kind === "absent" || v.status === 404);
    if (!required.includes(binding)) {
      if (declarations.length) throw new Error(say("absenceUnsupported", { id }));
      continue;
    }
    const [variant] = declarations;
    const rule = variant?.lifecycle;
    const codes = rule?.error_codes;
    if (declarations.length !== 1 || !exact(variant, ["status", "lifecycle"]) || variant.status !== 404 ||
        !exact(rule, ["kind", "error_codes"]) || rule.kind !== "absent" || !Array.isArray(codes) ||
        codes.length !== 1 || typeof codes[0] !== "string" || !/^[A-Za-z][A-Za-z0-9_]*$/u.test(codes[0])) {
      throw new Error(say("absenceDeclarationInvalid", { id }));
    }
  }
  return { absenceReads: required.length };
}
