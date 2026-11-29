import { format } from "../config.mjs";
export function failure(diagnostic, file, line, values) {
  return { code: diagnostic.code, file, line, message: format(diagnostic.message, values) };
}
