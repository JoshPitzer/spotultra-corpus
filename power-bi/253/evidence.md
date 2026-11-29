---
plane: PowerBI
spotultra_id: "253"
operation_id: Pipelines_CreatePipeline
capability: deployment-lifecycle/deployment-pipelines/create
method: POST
path: /v1.0/myorg/pipelines
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 253 — Pipelines_CreatePipeline

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "253"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Creates a new deployment pipeline. (`paths["/v1.0/myorg/pipelines"]["post"].summary`)
Required Scope: Pipeline.ReadWrite.All. (`paths["/v1.0/myorg/pipelines"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/create-pipeline

Interface: `POST https://api.powerbi.com/v1.0/myorg/pipelines`.
Request body (`CreatePipelineRequest`): `displayName` (required, string, maxLength 256), `description` (optional, string, maxLength 1024).
Response 201 Created returns a `Pipeline`: `id`, `displayName`, `description` (and `stages`, only returned when `$expand` is set to `stages` in a later request — not populated at creation time, since this request body has no stages).
