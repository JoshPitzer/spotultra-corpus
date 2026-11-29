---
plane: PowerBI
spotultra_id: "23"
operation_id: Dataflows_ExportDataflowAsAdmin
capability: tenant-inventory-audit/admin-dataflows/export
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/export
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 23 — Dataflows_ExportDataflowAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "23"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-dataflows.json` (spec record)

Exports the definition for the specified dataflow to a JSON file. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/export"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/export"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/export"]["get"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/export"]["get"].description`)
Response: 200 OK returns a file — "Exported Json file" (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/export"]["get"].responses["200"].description`) — the exported dataflow definition.

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dataflows-export-dataflow-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/dataflows/{dataflowId}/export`.
URI parameter: `dataflowId` (path, required, string, uuid) — the dataflow ID.
