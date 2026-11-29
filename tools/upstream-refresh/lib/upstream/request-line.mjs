import { documentSyntax } from "../config/policy.mjs";

export function requestLine(pattern) {
  const request = new RegExp(pattern);
  return (line) => {
    const match = request.exec(line);
    return match && documentSyntax.methods.includes(match[1]) ? match : null;
  };
}
