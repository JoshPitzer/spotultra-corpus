---
plane: PowerBI
spotultra_id: "264"
operation_id: Pipelines_UnassignWorkspace
capability: deployment-lifecycle/pipeline-stages/unassign-workspace
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 264 — Pipelines_UnassignWorkspace

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "264"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Unassigns the workspace from the specified stage in the specified deployment pipeline." (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace"]["post"].summary`)
Required Scope: "Pipeline.ReadWrite.All" (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace"]["post"].description`)
Limitations: "This operation will fail if there's an active deployment operation." (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/unassign-workspace

Interface: `POST https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/unassignWorkspace`, where `stageOrder` is the deployment pipeline stage order (Development = 0, Test = 1, Production = 2). No request body.
Response: `200 OK` with no response body on success.
