---
plane: PowerBI
spotultra_id: "116"
operation_id: Datasets_DeleteRows
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 116 — Datasets_DeleteRows

## Use this when

- You need to clear out all existing data from a push-dataset table in your My Workspace before loading a fresh batch.
- You're resetting a streaming or push table to empty without deleting the table's schema.
- You want to purge stale rows from a personal push dataset table ahead of a full reload.
- You need to empty a table's contents but keep its columns and measures intact for the next data push.
