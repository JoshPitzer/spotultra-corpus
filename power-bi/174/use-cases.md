---
plane: PowerBI
spotultra_id: "174"
operation_id: Datasets_GetDatasourcesInGroup
capability: semantic-models/dataset-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/datasources
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 174 — Datasets_GetDatasourcesInGroup

## 1. Confirming a workspace dataset's data source before a migration

Before repointing a team dataset to a new database, the owner first calls this operation to see the exact current `datasourceType` and `connectionDetails` in that group workspace, so the correct `datasourceSelector` can be built for an update.

## 2. Verifying a service-principal-driven update completed successfully

An automation running under a service principal updated a workspace dataset's data source, and then calls this operation to confirm the dataset's data source now shows the new connection details.

## 3. Auditing which data sources a shared workspace dataset uses

A workspace admin wants a full picture of every data source a shared dataset relies on — including whether each is bound to a gateway — before deciding on a gateway or credential change. This operation returns that full list with type-specific connection details in one call.
