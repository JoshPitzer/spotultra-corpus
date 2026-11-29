---
plane: PowerBI
spotultra_id: "101"
operation_id: Datasets_GetDatasources
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 101 — Datasets_GetDatasources

## 1. Confirming a data source connection before scheduling a migration

Before repointing a personal dataset to a new database, the owner first calls this operation to see the exact current `datasourceType` and `connectionDetails`, so the correct `datasourceSelector` can be built for an update.

## 2. Verifying a migration completed successfully

After updating a data source's server and database, the dataset owner calls this operation again to confirm the dataset's data source now shows the new connection details.

## 3. Auditing which data sources a personal dataset uses

A dataset owner wants a full picture of every data source a personal dataset relies on — including whether each is bound to a gateway — before deciding on a gateway or credential change. This operation returns that full list with type-specific connection details in one call.
