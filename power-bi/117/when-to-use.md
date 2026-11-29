---
plane: PowerBI
spotultra_id: "117"
operation_id: Datasets_PostRows
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 117 — Datasets_PostRows

## Use this when

- You need to stream or batch new data rows into a push-dataset table in your My Workspace.
- You're building an app or script that continuously appends new records to a personal push dataset.
- You want to add rows to a table without altering its existing data or schema.
- You need to post a set of key-value row objects that match your push-dataset table's column names.
