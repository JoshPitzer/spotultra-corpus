---
plane: PowerBI
spotultra_id: "264"
operation_id: Pipelines_UnassignWorkspace
capability: deployment-lifecycle/pipeline-stages/unassign-workspace
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 264 — Pipelines_UnassignWorkspace

## 1. Retiring a workspace no longer in use

A team is shutting down an old test workspace and needs to detach it from the pipeline's test stage before deleting or repurposing the workspace. Unassigning the workspace from the stage clears that link.

## 2. Freeing a workspace to reassign it elsewhere

A workspace assigned to one pipeline's stage needs to move to a different pipeline instead. Since a workspace can only be assigned to one deployment pipeline at a time, unassigning it from the current stage frees it up for the new assignment.

## 3. Correcting a mistaken assignment

An administrator realizes the wrong workspace was assigned to a stage during setup. Unassigning it removes the incorrect link so the correct workspace can be assigned in its place.
