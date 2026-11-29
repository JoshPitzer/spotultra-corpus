---
plane: PowerBI
spotultra_id: "190"
operation_id: Datasets_PostRowsInGroup
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 190 — Datasets_PostRowsInGroup

## Use this when

- You need to stream or batch new data rows into a push-dataset table that lives in a specific team or shared workspace.
- You're building a shared automation that continuously appends new records to a group-owned push dataset.
- You want to add rows to a table in a workspace you have write access to, without altering its existing data or schema.
- You need to post key-value row objects matching a workspace's push-dataset table columns.
