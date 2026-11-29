---
plane: PowerBI
spotultra_id: "190"
operation_id: Datasets_PostRowsInGroup
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 190 — Datasets_PostRowsInGroup

## Commonly confused with

### PowerBI 117 — Datasets_PostRows

This is the identical post-rows capability, but scoped to the caller's own My Workspace rather than a specific named group.

Choose PowerBI 117 when: the table is in a push dataset in the caller's own My Workspace.
Choose this operation when: the table is in a push dataset located in a specific named workspace.

### PowerBI 114 — Datasets_GetTables

Reads table schemas from My Workspace rather than adding rows to a group-scoped table.

Choose PowerBI 114 when: confirming a My Workspace table's columns before posting rows.
Choose this operation when: adding rows to a table in a specific workspace's push dataset.

### PowerBI 187 — Datasets_GetTablesInGroup

Reads the table list for the group-scoped push dataset rather than adding rows.

Choose PowerBI 187 when: confirming a workspace's dataset table schema before pushing rows.
Choose this operation when: you're ready to add new rows to that table.

### PowerBI 115 — Datasets_PutTable

Replaces a My Workspace table's schema rather than adding rows to a group's table.

Choose PowerBI 115 when: redefining a table's columns in your own My Workspace push dataset.
Choose this operation when: the schema is already correct and you just need to add rows to a workspace-owned table.

### PowerBI 188 — Datasets_PutTableInGroup

Replaces a table's schema in a specific workspace rather than adding rows.

Choose PowerBI 188 when: changing the table's structure in that workspace.
Choose this operation when: appending new data rows to an already-defined table in that workspace.

### PowerBI 116 — Datasets_DeleteRows

Removes all rows from a My Workspace table — the inverse of this add, at personal-workspace scope.

Choose PowerBI 116 when: clearing a My Workspace table's existing rows.
Choose this operation when: appending new rows to a table in a specific workspace.

### PowerBI 189 — Datasets_DeleteRowsInGroup

Removes rows from a table in the specified workspace — the inverse of this add.

Choose PowerBI 189 when: you want to clear out that workspace's table's existing rows.
Choose this operation when: you want to append new rows to that table's existing data.
