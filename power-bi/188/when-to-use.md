---
plane: PowerBI
spotultra_id: "188"
operation_id: Datasets_PutTableInGroup
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 188 — Datasets_PutTableInGroup

## Use this when

- You need to change the columns of an existing push-dataset table that lives in a specific named workspace.
- You want to update a table's description or `isHidden` flag for a push dataset owned by a team workspace.
- You need to redefine DAX measures on a table in a group-scoped push dataset.
- You're evolving a shared push data pipeline's schema and need to push the new table definition to a specific workspace's dataset.
- You want to replace a table's entire structure in a workspace you have write access to, without it needing to be your own My Workspace.
