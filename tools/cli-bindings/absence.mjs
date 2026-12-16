import path from "node:path";
import { loadConfig, repositoryRoot } from "../update-operations/lib/config.mjs";
import { readJson } from "../update-operations/lib/files.mjs";
import { readOperations } from "./operations.mjs";

const { corpus } = loadConfig();
const exact = (value, keys) => value && typeof value === "object" && !Array.isArray(value) &&
  Object.keys(value).length === keys.length && keys.every(key => Object.hasOwn(value, key));

export function checkAbsence(root = repositoryRoot) {
  const { read_model, read_shortcut, item_connections, read_file } = readOperations(root);
  const { ids } = readJson(path.join(root, corpus.index));
  const required = [read_model?.workspace, read_shortcut?.workspace, item_connections?.workspace];
  for (const binding of [...required, read_model?.personal, read_file?.workspace]) {
    const id = binding?.id;
    const [plane, number] = id?.split("/") ?? [];
    const entry = ids[plane]?.[number];
    if (!entry || entry.retired) throw new Error("Missing live CLI absence binding " + id);
    const contract = readJson(path.join(root, id, corpus.contract));
    const provider = corpus.planes.find(p => p.directory === plane);
    if (contract.method !== "GET" || contract.plane !== provider?.name || contract.spotultra_id !== number) {
      throw new Error(id + " invalid CLI absence read");
    }
    const variants = contract.response.variants;
    const declarations = variants.filter(v => v.lifecycle?.kind === "absent" || v.status === 404);
    if (!required.includes(binding)) {
      if (declarations.length) throw new Error(id + " unsupported CLI absence assertion");
      continue;
    }
    const [variant] = declarations;
    const rule = variant?.lifecycle;
    const codes = rule?.error_codes;
    if (declarations.length !== 1 || !exact(variant, ["status", "lifecycle"]) || variant.status !== 404 ||
        !exact(rule, ["kind", "error_codes"]) || rule.kind !== "absent" || !Array.isArray(codes) ||
        codes.length !== 1 || typeof codes[0] !== "string" || !/^[A-Za-z][A-Za-z0-9_]*$/u.test(codes[0])) {
      throw new Error(id + " invalid CLI absence declaration");
    }
  }
  return { absenceReads: required.length };
}
