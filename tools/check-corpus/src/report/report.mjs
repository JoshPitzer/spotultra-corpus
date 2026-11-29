import { compareNatural } from "../order.mjs";

const compareFailures = (left, right) =>
  compareNatural(left.file, right.file) || compareNatural(left.code, right.code) || compareNatural(left.message, right.message);

export function buildReport(operations, results) {
  const detail = results.flatMap(({ name, failures }) =>
    [...failures].sort(compareFailures).map((entry) => ({ check: name, ...entry })),
  );
  return {
    operations,
    failures: detail.length,
    checks: results.map(({ name, failures }) => ({ name, failures: failures.length })),
    detail,
  };
}

export const formatReport = (report) => `${JSON.stringify(report, null, 2)}\n`;
