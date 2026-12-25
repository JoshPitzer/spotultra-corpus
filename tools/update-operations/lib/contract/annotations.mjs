const MAPPINGS = ["operationAnnotations", "parameterAnnotations", "memberAnnotations", "memberTypeAnnotations", "requestAnnotations", "bodyAnnotations", "responseAnnotations"];

export function drivingAnnotations(rules) {
  return new Set([...MAPPINGS.flatMap((mapping) => rules[mapping].map(([annotation]) => annotation)), rules.trackingAnnotation]);
}
