---
plane: PowerBI
spotultra_id: "114"
operation_id: Datasets_GetTables
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 114 — Datasets_GetTables


## Discovering push-dataset tables

List table names before addressing a specific table. Column and measure definitions can be absent, so retain the authored table definition when an update or row payload depends on it.
