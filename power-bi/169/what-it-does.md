---
plane: PowerBI
spotultra_id: "169"
operation_id: Datasets_SetAllDatasetConnectionsInGroup
capability: semantic-models/dataset-gateways/set-all-connections
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.SetAllConnections
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 169 — Datasets_SetAllDatasetConnectionsInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.SetAllConnections` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation replaces every connection on a dataset in a specific named group workspace, identified by `groupId`, with a single new connection string, in one call. It only supports SQL DirectQuery datasets. Unlike operations that repoint one named data source or one gateway binding, this call sets the entire dataset's connection at once. Deprecated: Microsoft marks this operation as deprecated and states no retirement date. Use power-bi/172 (`Datasets_UpdateParametersInGroup`) or power-bi/171 (`Datasets_UpdateDatasourcesInGroup`) instead.

Both the spec record and the Microsoft documentation mark this operation as deprecated and no longer supported; the documentation states it isn't compatible with enhanced dataset metadata and directs callers to use Update Parameters In Group (for SQL, Azure Synapse, OData, and SharePoint data sources) or Update Datasources In Group (for other data source types) instead.

## What it returns or changes

This is a write operation. It changes the dataset's connection, within the specified group workspace, to the single new `connectionString` supplied in the request body, replacing all of the dataset's prior connections. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single SQL DirectQuery dataset within the specified group workspace (`groupId`), not the caller's My workspace. The required delegated scope is `Dataset.ReadWrite.All`.

## Limitations

Deprecated and no longer supported. Supports SQL DirectQuery datasets. Not compatible with enhanced dataset metadata.

Deprecated: Microsoft marks this operation as deprecated and states no retirement date. Use power-bi/172 (`Datasets_UpdateParametersInGroup`) or power-bi/171 (`Datasets_UpdateDatasourcesInGroup`) instead.
