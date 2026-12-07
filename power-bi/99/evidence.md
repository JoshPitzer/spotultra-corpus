---
plane: PowerBI
spotultra_id: "99"
operation_id: Datasets_UpdateDatasources
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 99 — Datasets_UpdateDatasources

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "99"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-datasources.json` (spec record)

Updates the data sources of the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources"]["post"].summary`)
Permissions: the user must be the dataset owner. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources"]["post"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/update-datasources

Scope (page updated 2026-09-15): the semantic model may be in My workspace or in another workspace where the caller holds the needed permissions. The spec copy's summary above still names only My workspace.
Recommends using enhanced dataset metadata with this API call.
Important: the original data source and the new data source must have the exact same schema; if using enhanced dataset metadata, refresh the dataset to get data from the new data sources; if not using enhanced dataset metadata, wait 30 minutes for the update to complete before refreshing.
Limitations: datasets created or modified using the public XMLA endpoint aren't supported (the admin must use the Azure Analysis Services client library for Tabular Object Model to change those data sources); only these data source types are supported: SQL Server, Azure SQL Server, Azure Analysis Services, Azure Synapse, OData, SharePoint, Teradata, and SAP HANA — for other data sources, use the Update Parameters API call instead; changing the data source type isn't supported; data sources that contain parameters in the connection string aren't supported; updating data sources that are part of merged or joined tables is only supported with enhanced dataset metadata; for an Advanced Query that references multiple data sources, only the first data source is updated (define the data source as a parameter and use Update Parameters to work around this); datasets with an incremental refresh policy aren't fully supported and calling this API may result in a partial data source update — running a dataset refresh first can help.
Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources`.
Request body: the required `updateDetails` array holds `UpdateDatasourceConnectionRequest` items. Each item pairs a selector with a replacement: `connectionDetails` holds the values the data source should end up with, and `datasourceSelector` (a `Datasource`) identifies the source to change. The selector can be left out only for a dataset that has a single data source.
Response: `200 OK` with no body.

## Service behaviour

On 2026-12-07 (UTC), in a development tenant, the `id` of each semantic model that Fabric 580 (`Items_ListSemanticModels`) returned equalled the `id` of the same dataset in the Power BI dataset lists (PowerBI 90 for My workspace, PowerBI 160 for other workspaces), for every model compared. Fabric 106 (`Workspaces_ListWorkspaces`) returned My workspace as a workspace with `type` `Personal`, and Fabric 580 listed its models. This operation, called with `datasetId` alone, answered `200` for a model in another workspace and for one in My workspace, and a read-back through PowerBI 101 showed the new connection details. On a push dataset, which Fabric 580 also lists, it answered 404 `ItemNotFound`: the dataset was found, but it has no data source that matches the selector. The value source of `datasetId` is therefore the Fabric 580 list of a workspace that Fabric 106 supplies (ruling `M-PBI-DATASET-BY-ID-SEMANTIC-MODELS`).
