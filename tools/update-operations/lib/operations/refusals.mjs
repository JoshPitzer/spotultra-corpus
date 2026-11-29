import { drivingAnnotations } from "../contract/annotations.mjs";
import { changesOperation } from "../request/steps.mjs";
import { duplicateOperations } from "../spec/duplicates.mjs";
import { enumSpill } from "./enum-spill.mjs";
import { untouchedChanges } from "./untouched.mjs";

function changedOperations(request, config) {
  return new Set(request[config.request.sections.operations].filter((operation) => changesOperation(config.request.actions[operation.action])).map((operation) => `${operation.plane}/${operation.id}`));
}

function drivingLosses(results, config) {
  const driving = drivingAnnotations(config.contract);
  return results.flatMap((result) => (result.lostAnnotations ?? []).filter((annotation) => driving.has(annotation.key)).map((annotation) => ({ operation: `${result.plane}/${result.id}`, ...annotation })));
}

export function refusals(workspace, request, results) {
  const { config } = workspace;
  const touched = changedOperations(request, config);
  const outcome = {
    conflicts: results.filter((result) => result.conflicts),
    untouchedChanges: [...untouchedChanges(workspace, touched), ...enumSpill(workspace, results, touched, new Set(request[config.request.sections.affected] ?? []))],
    lostAnnotations: drivingLosses(results, config),
    duplicateOperations: duplicateOperations(workspace, new Set(results.map((result) => result.spec).filter(Boolean))),
  };
  return Object.values(outcome).some((list) => list.length) ? outcome : null;
}
