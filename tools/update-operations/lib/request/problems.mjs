import output from "../output.json" with { type: "json" };
import diagnostics from "../diagnostics.json" with { type: "json" };
import { fill } from "../template.mjs";

export function problemList(file) {
  const problems = [];
  return {
    add(where, field, message) {
      problems.push(fill(field ? output.fieldProblem : output.entryProblem, { where, field, message }));
    },
    count() {
      return problems.length;
    },
    raise() {
      if (problems.length) throw new Error(fill(diagnostics.invalidRequest, { file, problems: problems.map((problem) => fill(output.problemItem, { problem })).join("\n") }));
    },
  };
}
