---
plane: PowerBI
spotultra_id: "187"
operation_id: Datasets_GetTablesInGroup
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 187 — Datasets_GetTablesInGroup


## Use this when

- You need to discover table names in an accessible push dataset.
- You need table identities before a table operation.
- You can use any returned metadata while allowing column and measure definitions to be absent.
