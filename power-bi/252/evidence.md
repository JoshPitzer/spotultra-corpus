---
plane: PowerBI
spotultra_id: "252"
operation_id: Pipelines_GetPipelines
capability: deployment-lifecycle/deployment-pipelines/list
method: GET
path: /v1.0/myorg/pipelines
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 252 — Pipelines_GetPipelines

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "252"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Returns a list of deployment pipelines that the user has access to. (`paths["/v1.0/myorg/pipelines"]["get"].summary`)
Required Scope: Pipeline.Read.All or Pipeline.ReadWrite.All. (`paths["/v1.0/myorg/pipelines"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/get-pipelines

Interface: `GET https://api.powerbi.com/v1.0/myorg/pipelines`. No optional parameters are documented.
Response 200 OK returns a `Pipelines` object: `@odata.context` and `value` (array of `Pipeline`, each with `id`, `displayName`, `description`, and `stages` — the latter only returned when `$expand` is set to `stages` in the request, though this operation's own interface does not document a `$expand` parameter).
