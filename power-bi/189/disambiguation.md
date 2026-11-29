---
plane: PowerBI
spotultra_id: "189"
operation_id: Datasets_DeleteRowsInGroup
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 189 — Datasets_DeleteRowsInGroup

## Commonly confused with

### PowerBI 116 — Datasets_DeleteRows

This is the identical delete-rows capability, but scoped to the caller's own My Workspace rather than a specific named group.

Choose PowerBI 116 when: the table is in a push dataset in the caller's own My Workspace.
Choose this operation when: the table is in a push dataset located in a specific named workspace.

### PowerBI 114 — Datasets_GetTables

Reads table schemas from My Workspace rather than deleting row data from a group.

Choose PowerBI 114 when: viewing tables in a My Workspace push dataset.
Choose this operation when: clearing rows from a table in a specific workspace's push dataset.

### PowerBI 187 — Datasets_GetTablesInGroup

Reads the table list for the group-scoped push dataset rather than deleting rows.

Choose PowerBI 187 when: you want to see tables in that workspace's push dataset.
Choose this operation when: you need to clear all rows from one of those tables.

### PowerBI 115 — Datasets_PutTable

Replaces a My Workspace table's schema rather than deleting rows in a group.

Choose PowerBI 115 when: redefining a table's columns in your own My Workspace push dataset.
Choose this operation when: clearing a table's rows in a specific workspace's push dataset.

### PowerBI 188 — Datasets_PutTableInGroup

Replaces the table's schema rather than clearing its rows.

Choose PowerBI 188 when: you need to change the table's columns or measures.
Choose this operation when: you only want to remove the table's existing rows, leaving its schema untouched.

### PowerBI 117 — Datasets_PostRows

Adds new rows to a My Workspace table — the inverse of this delete, at personal-workspace scope.

Choose PowerBI 117 when: appending rows to a My Workspace push-dataset table.
Choose this operation when: removing all existing rows from a table in a specific workspace.

### PowerBI 190 — Datasets_PostRowsInGroup

Adds new rows to a table in the specified workspace — the inverse of this delete.

Choose PowerBI 190 when: you want to append new data rows to that workspace's table.
Choose this operation when: you want to remove all of that table's existing rows instead.
