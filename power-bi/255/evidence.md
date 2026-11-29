---
plane: PowerBI
spotultra_id: "255"
operation_id: Pipelines_GetPipeline
capability: deployment-lifecycle/deployment-pipelines/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 255 — Pipelines_GetPipeline

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "255"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Returns the specified deployment pipeline. (`paths["/v1.0/myorg/pipelines/{pipelineId}"]["get"].summary`)
Required Scope: Pipeline.ReadWrite.All or Pipeline.Read.All. (`paths["/v1.0/myorg/pipelines/{pipelineId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/get-pipeline

Interface: `GET https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}`, with optional parameter `$expand`.
URI parameters: `pipelineId` (path, required, string uuid) — the deployment pipeline ID; `$expand` (query, optional, string, default `stages`) — accepts a comma-separated list of data types to expand inline in the response; supports `stages`.
Response 200 OK returns a `Pipeline`: `id`, `displayName`, `description`, and `stages` (array of `PipelineStage`, each with `order`, `workspaceId`, `workspaceName` — only returned when `$expand` is set to `stages`).
Examples show the response both with stages expanded (each stage carrying `order` and, where assigned, `workspaceId`/`workspaceName`) and without stages expanded (just `id`, `displayName`, `description`).
