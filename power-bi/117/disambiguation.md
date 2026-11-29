---
plane: PowerBI
spotultra_id: "117"
operation_id: Datasets_PostRows
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 117 — Datasets_PostRows

## Commonly confused with

### PowerBI 190 — Datasets_PostRowsInGroup

This is the identical post-rows capability, but scoped to a dataset in a specific named workspace rather than the caller's own My Workspace.

Choose PowerBI 190 when: the table you're adding rows to is in a push dataset located in a specific named workspace.
Choose this operation when: the table is in a push dataset in the caller's own My Workspace.

### PowerBI 114 — Datasets_GetTables

Reads the current table list and schema rather than adding row data.

Choose PowerBI 114 when: you want to confirm a table's column names before posting rows to it.
Choose this operation when: you're ready to add new rows to a table you've already identified.

### PowerBI 187 — Datasets_GetTablesInGroup

Reads the table list for a group-scoped push dataset rather than adding rows.

Choose PowerBI 187 when: confirming a workspace's dataset table schema before pushing rows.
Choose this operation when: adding rows to a table in your own My Workspace (use PowerBI 190 for the group-scoped equivalent).

### PowerBI 115 — Datasets_PutTable

Replaces a table's schema rather than adding new data rows.

Choose PowerBI 115 when: you need to change the table's columns or measures.
Choose this operation when: the schema is already correct and you just need to add new rows of data.

### PowerBI 188 — Datasets_PutTableInGroup

Replaces a table's schema in a specific workspace rather than adding rows.

Choose PowerBI 188 when: redefining a table's structure in a group-scoped push dataset.
Choose this operation when: adding new data rows to an already-defined My Workspace table.

### PowerBI 116 — Datasets_DeleteRows

Removes ALL rows from a table — the inverse of this add.

Choose PowerBI 116 when: you want to clear out a My Workspace table's existing rows.
Choose this operation when: you want to append new rows to a table's existing data.

### PowerBI 189 — Datasets_DeleteRowsInGroup

Removes all rows from a table in a specific workspace — the inverse of this add, at group scope.

Choose PowerBI 189 when: clearing a workspace-owned table's existing rows.
Choose this operation when: appending new rows to a My Workspace table's existing data.
