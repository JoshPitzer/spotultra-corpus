---
plane: PowerBI
spotultra_id: "189"
operation_id: Datasets_DeleteRowsInGroup
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 189 — Datasets_DeleteRowsInGroup

## Use this when

- You need to clear out all rows from a push-dataset table that lives in a specific team or shared workspace.
- You're resetting a group-owned streaming table to empty before a fresh reload, without touching its schema.
- You want to purge stale rows from a shared push dataset table ahead of a scheduled push.
- You need to empty a table in a workspace you have write access to, but it isn't your own My Workspace.
