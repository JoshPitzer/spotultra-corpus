---
plane: PowerBI
spotultra_id: "116"
operation_id: Datasets_DeleteRows
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 116 — Datasets_DeleteRows

## Commonly confused with

### PowerBI 189 — Datasets_DeleteRowsInGroup

This is the identical delete-rows capability, but scoped to a dataset in a specific named workspace rather than the caller's own My Workspace.

Choose PowerBI 189 when: the table whose rows you need to clear is in a push dataset located in a specific named workspace.
Choose this operation when: the table is in a push dataset in the caller's own My Workspace.

### PowerBI 114 — Datasets_GetTables

Reads the current table list and schema rather than deleting row data.

Choose PowerBI 114 when: you want to see what tables and columns exist in a My Workspace push dataset.
Choose this operation when: you need to clear all rows out of a specific table.

### PowerBI 187 — Datasets_GetTablesInGroup

Reads the table list for a group-scoped push dataset rather than deleting row data.

Choose PowerBI 187 when: you want to see tables in a workspace's push dataset.
Choose this operation when: you need to clear rows from a table in your own My Workspace (use PowerBI 189 for the group-scoped equivalent).

### PowerBI 115 — Datasets_PutTable

Replaces a table's SCHEMA (columns, measures, metadata), not its row data.

Choose PowerBI 115 when: you need to redefine a table's columns or measures.
Choose this operation when: you only want to clear the table's existing rows, leaving its schema untouched.

### PowerBI 188 — Datasets_PutTableInGroup

Replaces a table's schema in a specific workspace rather than deleting its rows.

Choose PowerBI 188 when: redefining a table's schema in a group-scoped push dataset.
Choose this operation when: clearing a My Workspace table's rows without changing its schema.

### PowerBI 117 — Datasets_PostRows

Adds new rows of data — the inverse of this delete.

Choose PowerBI 117 when: you want to append new data rows to a My Workspace push-dataset table.
Choose this operation when: you want to remove all of a table's existing rows instead of adding to them.

### PowerBI 190 — Datasets_PostRowsInGroup

Adds new rows to a table in a specific workspace — the inverse of this delete, at group scope.

Choose PowerBI 190 when: appending rows to a table in a group-scoped push dataset.
Choose this operation when: clearing all existing rows from a My Workspace table.
