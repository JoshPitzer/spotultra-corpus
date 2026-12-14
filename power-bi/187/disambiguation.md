---
plane: PowerBI
spotultra_id: "187"
operation_id: Datasets_GetTablesInGroup
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 187 — Datasets_GetTablesInGroup

## Commonly confused with

### PowerBI 114 — Datasets_GetTables

This is the identical get-tables capability, but addressed by dataset ID alone; live verification also accepted an accessible named-workspace push dataset; its documentation also explicitly states a required delegated scope (`Dataset.ReadWrite.All` or `Dataset.Read.All`), where this group-scoped operation's Required Scope section is empty in both the spec and docs.

Choose PowerBI 114 when: the push dataset is in the caller's own My Workspace and no workspace ID is available or needed.
Choose this operation when: the push dataset lives in a specific named workspace identified by a `groupId`.

### PowerBI 115 — Datasets_PutTable

Replaces a table's schema in My Workspace rather than reading the group-scoped table list.

Choose PowerBI 115 when: overwriting a push-dataset table's schema in My Workspace.
Choose this operation when: reading the table list for a dataset in a specific workspace.

### PowerBI 188 — Datasets_PutTableInGroup

Replaces a table's schema in the specified workspace rather than reading it.

Choose PowerBI 188 when: overwriting a table's schema for a push dataset in a specific named workspace.
Choose this operation when: you only need to read that dataset's current table list, not change it.

### PowerBI 116 — Datasets_DeleteRows

Deletes rows from a My Workspace table rather than reading the group-scoped table list.

Choose PowerBI 116 when: clearing row data from a push-dataset table in My Workspace.
Choose this operation when: reading table schemas for a dataset in a specific workspace.

### PowerBI 189 — Datasets_DeleteRowsInGroup

Deletes all rows from a table in the specified workspace rather than reading the table list.

Choose PowerBI 189 when: clearing row data from a push-dataset table in a specific named workspace.
Choose this operation when: you want to read that workspace's dataset table list, not delete row data.

### PowerBI 117 — Datasets_PostRows

Adds new rows to a My Workspace table rather than reading the group-scoped table list.

Choose PowerBI 117 when: pushing new data rows into a My Workspace push-dataset table.
Choose this operation when: reading table schemas for a dataset in a specific workspace.

### PowerBI 190 — Datasets_PostRowsInGroup

Adds new rows to a table in the specified workspace rather than reading the table list.

Choose PowerBI 190 when: pushing new rows into a push-dataset table that lives in a specific named workspace.
Choose this operation when: you only need to read that workspace's dataset table list, not add rows.
