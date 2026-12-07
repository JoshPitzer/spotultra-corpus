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

Scope (page updated 2026-09-15): the semantic model may be in My workspace or in another workspace where the caller holds the needed permissions. The spec copy's summary above still names only My workspace.
Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/datasources`.
Response `Datasources` (OData wrapper) contains `@odata.context` and `value` (array of `Datasource`).
`Datasource` fields: `name` (deprecated, DirectQuery only), `connectionString` (deprecated, DirectQuery only), `datasourceType`, `connectionDetails` (a `DatasourceConnectionDetails` object with fields such as `server`, `database`, `url`, `path`, `kind`, `account`, `domain`, `emailAddress`, `loginServer`, `classInfo`), `gatewayId` (the bound gateway ID, empty when not bound to a gateway), `datasourceId` (the bound data source ID, empty when not bound to a gateway).
Sample responses cover the Analysis Services, Azure Blobs, Excel/File, Extension, Microsoft Exchange, OData, Oracle, Salesforce, SAP HANA, SharePoint and SQL data source types, each `value` entry showing the type-specific fields populated in `connectionDetails` (optional strings such as `server`, `database`, `url`, `path`, `kind`).
No documented rate limits or pagination for this call.

## Service behaviour

On 2026-12-07 (UTC), in a development tenant, the `id` of each semantic model that Fabric 580 (`Items_ListSemanticModels`) returned equalled the `id` of the same dataset in the Power BI dataset lists (PowerBI 90 for My workspace, PowerBI 160 for other workspaces), for every model compared. Fabric 106 (`Workspaces_ListWorkspaces`) returned My workspace as a workspace with `type` `Personal`, and Fabric 580 listed its models. This operation, called with `datasetId` alone, answered `200` with the model's data sources for models in other workspaces and for one in My workspace. On a push dataset, which Fabric 580 also lists, it answered `200` with an empty `value`. The value source of `datasetId` is therefore the Fabric 580 list of a workspace that Fabric 106 supplies (ruling `M-PBI-DATASET-BY-ID-SEMANTIC-MODELS`).
