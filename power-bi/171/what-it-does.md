---
plane: PowerBI
spotultra_id: "171"
operation_id: Datasets_UpdateDatasourcesInGroup
capability: semantic-models/dataset-datasources/update-datasources
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 171 — Datasets_UpdateDatasourcesInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.UpdateDatasources` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the underlying data source connection details of a dataset that lives in a specific named group workspace, identified by `groupId` — not the caller's personal My workspace. It repoints one or more of the dataset's existing data sources to a new server, database, URL, or other connection target, without touching the dataset's report or model definition.

The original data source and the new data source must have exactly the same schema. It supports only these data source types: SQL Server, Azure SQL Server, Azure Analysis Services, Azure Synapse, OData, SharePoint, Teradata, and SAP HANA. Changing a data source's type is not supported. The documentation recommends pairing this call with enhanced dataset metadata; without it, the documentation states you should wait 30 minutes after calling this operation before refreshing the dataset.

For a dataset with more than one data source, the caller must identify which one to change with a `datasourceSelector`; when a dataset has only one data source, the selector can be omitted.

## What it returns or changes

This is a write operation. It changes the tenant's dataset connection metadata for a dataset in the specified group workspace: the identified data source(s) are repointed to the new `connectionDetails` supplied in the request body. It does not itself refresh the dataset's data. The request body is a list of `updateDetails`, each entry pairing a `datasourceSelector` with the new `connectionDetails` to apply. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single dataset within the specified group workspace (`groupId`), not the caller's My workspace. The caller must be the dataset's owner. The required delegated scope is `Dataset.ReadWrite.All`. Unlike the My-workspace-scoped variant, this call can also be made by a service principal profile.

## Limitations

Datasets created or modified using the public XMLA endpoint aren't supported. Data sources whose connection string contains parameters aren't supported. Updating data sources that are part of merged or joined tables is only supported when the dataset uses enhanced dataset metadata. For an Advanced Query that references multiple data sources, only the first data source is updated by this call. Datasets with an incremental refresh policy aren't fully supported and may see only a partial update.
