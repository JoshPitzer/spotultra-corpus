---
plane: PowerBI
spotultra_id: "42"
operation_id: Imports_GetImportsAsAdmin
capability: tenant-inventory-audit/tenant-audit-reads/list-imports
method: GET
path: /v1.0/myorg/admin/imports
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 42 — Imports_GetImportsAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` — the operation located by `"x-spotultra-spotultra-id": "42"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/tenant-audit-reads.json` (spec record)

Returns a list of imports for the organization. (`paths["/v1.0/myorg/admin/imports"]["get"].summary`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/imports"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/imports"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/imports-get-imports-as-admin

Permissions: the user must be a Fabric administrator or authenticate using a service principal; delegated permissions are supported. When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/imports`, with optional `$expand`, `$filter`, `$top`, and `$skip` query parameters. `$expand` expands related entities inline; `$filter` returns a subset of results based on an OData filter condition; `$top` returns only the first n results; `$skip` skips the first n results.
Response `Imports` (an OData response wrapper) contains `@odata.context` and `value` (array of `Import`).
Each `Import` carries `id`, `name`, `importState` (Publishing, Succeeded, Failed), `reports`, `datasets`, `createdDateTime`, `updatedDateTime`, and `error` (present when the import failed).
Sample response shows `Import` entries in `value` carrying `importState` (one of `Publishing`, `Succeeded`, `Failed`) alongside their associated `datasets` and `reports` arrays.
