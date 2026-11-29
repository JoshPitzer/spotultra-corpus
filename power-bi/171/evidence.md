---
plane: PowerBI
spotultra_id: "171"
operation_id: Datasets_UpdateDatasourcesInGroup
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 171 — Datasets_UpdateDatasourcesInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "171"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-datasources.json` (spec record)

Updates the data sources of the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/update-datasources-in-group

Recommends using enhanced dataset metadata with this API call.
Important: the original data source and the new data source must have the exact same schema; if using enhanced dataset metadata, refresh the dataset to get data from the new data sources; if not using enhanced dataset metadata, wait 30 minutes for the update to complete before refreshing.
Permissions: the user must be the dataset owner. This API call can also be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Limitations: datasets created or modified using the public XMLA endpoint aren't supported; only these data source types are supported: SQL Server, Azure SQL Server, Azure Analysis Services, Azure Synapse, OData, SharePoint, Teradata, and SAP HANA — for other data sources, use the Update Parameters In Group API call instead; changing the data source type isn't supported; data sources that contain parameters in the connection string aren't supported; updating data sources that are part of merged or joined tables is only supported with enhanced dataset metadata; for an Advanced Query that references multiple data sources, only the first data source is updated; datasets with an incremental refresh policy aren't fully supported.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources`, with URI parameters `groupId` (the workspace ID) and `datasetId`.
Request body: the required `updateDetails` array holds `UpdateDatasourceConnectionRequest` items, each with `connectionDetails` and a `datasourceSelector`; the selector has to be supplied whenever the dataset has two or more data sources.
Response: `200 OK` with no body.
