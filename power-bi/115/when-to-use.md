---
plane: PowerBI
spotultra_id: "115"
operation_id: Datasets_PutTable
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 115 — Datasets_PutTable

## Use this when

- You need to change the columns (add, remove, or redefine data types) of an existing push-dataset table in your My Workspace.
- You want to update a push-dataset table's description or its `isHidden` flag.
- You need to redefine the DAX measures attached to a push-dataset table you own.
- You're evolving a streaming or push data pipeline's target schema and need to push the new table definition to Power BI.
- You want to replace a table's entire structure in one call rather than only adding new rows.
