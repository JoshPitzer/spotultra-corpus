---
plane: PowerBI
spotultra_id: "101"
operation_id: Datasets_GetDatasources
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 101 — Datasets_GetDatasources

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "101"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-datasources.json` (spec record)

Returns a list of data sources for the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}/datasources"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}/datasources"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-datasources

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/datasources`.
Response `Datasources` (OData wrapper) contains `@odata.context` and `value` (array of `Datasource`).
`Datasource` fields: `name` (deprecated, DirectQuery only), `connectionString` (deprecated, DirectQuery only), `datasourceType`, `connectionDetails` (a `DatasourceConnectionDetails` object with fields such as `server`, `database`, `url`, `path`, `kind`, `account`, `domain`, `emailAddress`, `loginServer`, `classInfo`), `gatewayId` (the bound gateway ID, empty when not bound to a gateway), `datasourceId` (the bound data source ID, empty when not bound to a gateway).
Sample responses cover the Analysis Services, Azure Blobs, Excel/File, Extension, Microsoft Exchange, OData, Oracle, Salesforce, SAP HANA, SharePoint and SQL data source types, each `value` entry showing the type-specific fields populated in `connectionDetails` (optional strings such as `server`, `database`, `url`, `path`, `kind`).
No documented rate limits or pagination for this call.
