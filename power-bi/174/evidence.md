---
plane: PowerBI
spotultra_id: "174"
operation_id: Datasets_GetDatasourcesInGroup
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 174 — Datasets_GetDatasourcesInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "174"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-datasources.json` (spec record)

Returns a list of data sources for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources"]["get"].description`)
Limitations: caller must have Write permissions on the dataset. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-datasources-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources`, with URI parameters `groupId` (the workspace ID) and `datasetId`.
Response `Datasources` (OData wrapper) contains `@odata.context` and `value` (array of `Datasource`).
`Datasource` fields: `name` (deprecated, DirectQuery only), `connectionString` (deprecated, DirectQuery only), `datasourceType`, `connectionDetails` (a `DatasourceConnectionDetails` object), `gatewayId`, `datasourceId`.
Sample responses cover the same set of data source types as PowerBI 101 (`Datasets_GetDatasources`), the variant that names the dataset by `datasetId` alone, each a `value` array of `Datasource` objects pairing `datasourceType` (string) with the type-specific optional string members of `connectionDetails` and optional `gatewayId`/`datasourceId` (uuid).
