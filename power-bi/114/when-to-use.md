---
plane: PowerBI
spotultra_id: "114"
operation_id: Datasets_GetTables
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 114 — Datasets_GetTables

## Use this when

- You want to see the current schema of a push dataset you own in your My Workspace.
- You need to confirm what columns and data types a table in your push dataset currently has before pushing new rows.
- You want to check whether a push dataset table is hidden, or read its description.
- You need to enumerate all tables defined inside a specific push dataset in your own workspace.
- You want to see what measures are defined on a push dataset's tables.
