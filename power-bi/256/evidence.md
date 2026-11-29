---
plane: PowerBI
spotultra_id: "256"
operation_id: Pipelines_UpdatePipeline
capability: deployment-lifecycle/deployment-pipelines/update
method: PATCH
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 256 — Pipelines_UpdatePipeline

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "256"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Updates the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}"]["patch"].summary`)
Required Scope: Pipeline.ReadWrite.All. (`paths["/v1.0/myorg/pipelines/{pipelineId}"]["patch"].description`)
Request body (`UpdatePipelineRequest`, "An updated display name and/or a description is required" (`definitions["UpdatePipelineRequest"].description`)): `displayName` (optional, string, maxLength 256) — the updated display name; `description` (optional, string, maxLength 1024) — the updated description.

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/update-pipeline

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}`.
URI parameter: `pipelineId` (path, required, string uuid) — the deployment pipeline ID.
Response 200 OK returns the updated `Pipeline`: `id`, `displayName`, `description`.
