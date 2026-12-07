---
plane: PowerBI
spotultra_id: "99"
operation_id: Datasets_UpdateDatasources
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 99 — Datasets_UpdateDatasources

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/Default.UpdateDatasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the underlying data source connection details of a dataset (semantic model) named by its ID alone. Microsoft's reference says that dataset may be in **My workspace** or in another workspace where the caller holds the needed permissions. It repoints one or more of the dataset's existing data sources to a new server, database, URL, or other connection target, without touching the dataset's report or model definition. Microsoft documents these fields as deprecated: `updateDetails[].datasourceSelector.name`, `updateDetails[].datasourceSelector.connectionString` in the request body (marked deprecated and available only for DirectQuery; Microsoft's examples select the data source by `datasourceType` and `connectionDetails`).

The original data source and the new data source must have exactly the same schema; this call swaps where the data comes from, not what shape the data has. It supports only these data source types: SQL Server, Azure SQL Server, Azure Analysis Services, Azure Synapse, OData, SharePoint, Teradata, and SAP HANA. Changing a data source's type is not supported. The Microsoft documentation recommends using this call together with enhanced dataset metadata; when a dataset doesn't use enhanced dataset metadata, the documentation states you should wait 30 minutes after calling this operation before refreshing the dataset, so the update has time to take effect.

For a dataset that has more than one data source, the caller must identify which one to change with a `datasourceSelector`; when a dataset has only one data source, the selector can be omitted.

## What it returns or changes

This is a write operation. It changes the tenant's dataset connection metadata: the specified data source(s) on the dataset are repointed to the new `connectionDetails` supplied in the request body. It does not itself refresh the dataset's data — a refresh must be triggered separately to pull data from the new source. The request body is a list of `updateDetails`, each entry pairing a `datasourceSelector` (identifying the existing data source, by type and current connection details) with the new `connectionDetails` to apply. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single dataset, named by `datasetId`; Microsoft's reference says it may be in My workspace or in another workspace where the caller holds the needed permissions. The caller must be the dataset's owner. The required delegated scope is `Dataset.ReadWrite.All`.

## Limitations

Datasets created or modified using the public XMLA endpoint aren't supported; those data sources must be changed via the Azure Analysis Services client library for Tabular Object Model instead. Data sources whose connection string contains parameters aren't supported. Updating data sources that are part of merged or joined tables is only supported when the dataset uses enhanced dataset metadata. For an Advanced Query that references multiple data sources, only the first data source is updated by this call. Datasets with an incremental refresh policy aren't fully supported and may see only a partial update.
