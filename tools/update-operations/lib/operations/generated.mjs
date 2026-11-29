import { generateContract } from "../contract/generate.mjs";

export function generatedFor(operationRecord, definitions, plane, id, executionIdentity, rules) {
  return generateContract({ definitions, operation: operationRecord.operation, method: operationRecord.method, plane: plane.name, id, executionIdentity, rules });
}
