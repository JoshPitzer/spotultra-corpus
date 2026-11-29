---
plane: PowerBI
spotultra_id: "21"
operation_id: Dataflows_GetDataflowsAsAdmin
capability: tenant-inventory-audit/admin-dataflows/list
method: GET
path: /v1.0/myorg/admin/dataflows
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 21 — Dataflows_GetDataflowsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "21"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-dataflows.json` (spec record)

Returns a list of dataflows for the organization. (`paths["/v1.0/myorg/admin/dataflows"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/dataflows"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/dataflows"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/dataflows"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dataflows-get-dataflows-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/dataflows`, with optional parameters `$filter`, `$top`, `$skip`.
`$filter` returns a subset of results based on an OData filter condition. `$top` returns only the first n results. `$skip` skips the first n results.
Response `AdminDataflows` (OData wrapper) contains `@odata.context` and `value` (array of `AdminDataflow`).
`AdminDataflow` fields: `objectId` (the dataflow ID), `name`, `description`, `modelUrl` (a URL to the dataflow definition file, model.json), `configuredBy` (the dataflow owner), `workspaceId`.
Sample response shows a dataflow with `objectId`, `name`, `description`, `modelUrl`, `configuredBy`, and `workspaceId`.
