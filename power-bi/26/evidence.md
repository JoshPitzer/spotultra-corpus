---
plane: PowerBI
spotultra_id: "26"
operation_id: Datasets_GetDatasourcesAsAdmin
capability: tenant-inventory-audit/admin-datasets/datasources
method: GET
path: /v1.0/myorg/admin/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 26 — Datasets_GetDatasourcesAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-datasets.json` — the operation located by `"x-spotultra-spotultra-id": "26"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-datasets.json` (spec record)

Returns a list of data sources for the specified dataset. (`paths["/v1.0/myorg/admin/datasets/{datasetId}/datasources"]["get"].summary`)
Permissions: the user must be a Fabric administrator or authenticate using a service principal. Delegated permissions are supported. (`paths["/v1.0/myorg/admin/datasets/{datasetId}/datasources"]["get"].description`)
Required Scope: Tenant.Read.All or Tenant.ReadWrite.All. Relevant only when authenticating via a standard delegated admin access token; must not be present when authentication via a service principal is used. (`paths["/v1.0/myorg/admin/datasets/{datasetId}/datasources"]["get"].description`)
Limitations: maximum 300 requests per hour. (`paths["/v1.0/myorg/admin/datasets/{datasetId}/datasources"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/datasets-get-datasources-as-admin

When running under service principal authentication, an app must not have any admin-consent required permissions for Power BI set on it in the Azure portal.
Interface: `GET https://api.powerbi.com/v1.0/myorg/admin/datasets/{datasetId}/datasources`.
URI parameter: `datasetId` (path, required, string) — no further description given for this parameter on this page.
Response `Datasources` (OData wrapper) contains `@odata.context` and `value` (array of `Datasource`).
`Datasource` fields: `name` (deprecated, available only for DirectQuery), `connectionString` (deprecated, available only for DirectQuery), `datasourceType`, `connectionDetails` (server, database, and other connection details), `gatewayId` (empty when not bound to a gateway; for a gateway cluster this refers to the primary gateway in the cluster), `datasourceId` (empty when not bound to a gateway).
Sample response shows `value` data-source entries with `name`, `connectionString`, `datasourceType`, `datasourceId`, `gatewayId`, and `connectionDetails` containing `server` and `database`; the contract types all of these as optional strings, with `datasourceId` and `gatewayId` in uuid format.
