---
plane: PowerBI
spotultra_id: "98"
operation_id: Datasets_SetAllDatasetConnections
capability: semantic-models/dataset-gateways/set-all-connections
method: POST
path: /v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 98 — Datasets_SetAllDatasetConnections

## Operation

POST `/v1.0/myorg/datasets/{datasetId}/Default.SetAllConnections` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation replaces every connection on a dataset in the caller's own **My workspace** with a single new connection string, in one call. It only supports SQL DirectQuery datasets. Unlike operations that repoint one named data source or one gateway binding, this call sets the entire dataset's connection at once. Deprecated: Microsoft marks this operation as deprecated and states no retirement date. Use power-bi/100 (`Datasets_UpdateParameters`) or power-bi/99 (`Datasets_UpdateDatasources`) instead.

Both the spec record and the Microsoft documentation mark this operation as deprecated and no longer supported; the documentation states it isn't compatible with enhanced dataset metadata and directs callers to use Update Parameters (for SQL, Azure Synapse, OData, and SharePoint data sources) or Update Datasources (for other data source types) instead.

## What it returns or changes

This is a write operation. It changes the dataset's connection to the single new `connectionString` supplied in the request body, replacing all of the dataset's prior connections. The response is `200 OK` with no body.

## Who can call it and at what scope

The effect is scoped to a single SQL DirectQuery dataset in the caller's own My workspace. The required delegated scope is `Dataset.ReadWrite.All`.

## Limitations

Deprecated and no longer supported. Only supports SQL DirectQuery datasets. Not compatible with enhanced dataset metadata.

Deprecated: Microsoft marks this operation as deprecated and states no retirement date. Use power-bi/100 (`Datasets_UpdateParameters`) or power-bi/99 (`Datasets_UpdateDatasources`) instead.
