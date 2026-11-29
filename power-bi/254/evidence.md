---
plane: PowerBI
spotultra_id: "254"
operation_id: Pipelines_DeletePipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 254 — Pipelines_DeletePipeline

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "254"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Deletes the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}"]["delete"].summary`)
Required Scope: Pipeline.ReadWrite.All. (`paths["/v1.0/myorg/pipelines/{pipelineId}"]["delete"].description`)
Limitations: this operation will fail if there's an active deployment operation. (`paths["/v1.0/myorg/pipelines/{pipelineId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/delete-pipeline

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}`.
URI parameter: `pipelineId` (path, required, string uuid) — the deployment pipeline ID.
Response 200 OK, with no response body shown.
