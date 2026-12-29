import { fill } from "../../../shared/template.mjs";
export function failure(diagnostic, file, line, values) {
  return { code: diagnostic.code, file, line, message: fill(diagnostic.message, values) };
}
