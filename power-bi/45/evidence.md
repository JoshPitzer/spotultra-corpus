---
plane: PowerBI
spotultra_id: "45"
operation_id: Pipelines_GetPipelinesAsAdmin
capability: deployment-lifecycle/deployment-pipelines/list-as-admin
method: GET
path: /v1.0/myorg/admin/pipelines
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 45 — Pipelines_GetPipelinesAsAdmin

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "45"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Returns a list of deployment pipelines for the organization. (`paths["/v1.0/myorg/admin/pipelines"]["get"].summary`)
Permissions: the user must have administrator rights or authenticate using a service principal. (`paths["/v1.0/myorg/admin/pipelines"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/pipelines"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/pipelines"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/pipelines-get-pipelines-as-admin

Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/pipelines`, with optional query parameters `$expand` (comma-separated list of data types to expand inline — supports `users` and `stages`), `$filter` (only supports filtering for orphaned deployment pipelines; unsupported filters return unfiltered results), `$top` (first n results, range 1-5000), and `$skip` (skip the first n results, used with `$top` to fetch beyond the first 5000).
Response 200 OK returns an `AdminPipelines` object: `@odata.context` and `value` (array of `AdminPipeline`, each with `id`, `displayName`, `description`, and — only when `$expand` is set — `stages` and `users`, the latter listing each user's `identifier`, `accessRight`, and `principalType`).
Examples cover listing deployment pipelines for the whole organization (`GET /v1.0/myorg/admin/pipelines`) and finding orphaned deployment pipelines (those with no users assigned) by setting the optional `$filter` string query parameter to `(not users/any())`, the only filter this operation supports.
