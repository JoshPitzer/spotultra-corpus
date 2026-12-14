---
plane: PowerBI
spotultra_id: "187"
operation_id: Datasets_GetTablesInGroup
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 187 — Datasets_GetTablesInGroup


## Discovering push-dataset tables

List table names before addressing a specific table. Column and measure definitions can be absent, so retain the authored table definition when an update or row payload depends on it.
