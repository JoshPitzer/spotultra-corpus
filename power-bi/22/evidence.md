---
plane: PowerBI
spotultra_id: "22"
operation_id: Dataflows_GetDataflowDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-dataflows/datasources
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/datasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 22 — Dataflows_GetDataflowDatasourcesAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-dataflows.json` — the operation located by `"x-spotultra-spotultra-id": "22"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-dataflows.json` (spec record)

Returns a list of data sources for the specified dataflow. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/datasources"]["get"].summary`)
Deleted data sources will still appear in the response. This may include both cloud and on-premise data gateway sources. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/datasources"]["get"].description`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/datasources"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/dataflows/{dataflowId}/datasources"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/dataflows-get-dataflow-datasources-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/dataflows/{dataflowId}/datasources`.
URI parameter: `dataflowId` (path, required, string, uuid) — the dataflow ID.
Response `Datasources` (OData wrapper) contains `@odata.context` and `value` (array of `Datasource`).
`Datasource` fields: `name` (deprecated, available only for DirectQuery), `connectionString` (deprecated, available only for DirectQuery), `datasourceType`, `connectionDetails` (server, database, and other connection details), `gatewayId` (empty when not bound to a gateway; for a gateway cluster this refers to the primary gateway in the cluster), `datasourceId` (empty when not bound to a gateway).
Sample response shows `value` data-source entries with `name`, `connectionString`, `datasourceType`, `datasourceId`, `gatewayId`, and `connectionDetails` containing `server` and `database`; the contract types all of these as optional strings, with `datasourceId` and `gatewayId` in uuid format.
No rate limit is stated on this documentation page for this operation.
