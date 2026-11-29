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

- You want to see the current schema of a push dataset that lives in a specific team or shared workspace, not your My Workspace.
- You know a workspace ID and a dataset ID and want to list that dataset's tables.
- You need to confirm columns and data types for a push-dataset table before pushing rows into it, where the dataset is in a named group.
- You want to check whether a table in a group-scoped push dataset is hidden.
- You need to enumerate measures defined on tables of a push dataset owned by a workspace, not your personal workspace.
