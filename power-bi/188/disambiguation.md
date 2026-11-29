---
plane: PowerBI
spotultra_id: "188"
operation_id: Datasets_PutTableInGroup
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 188 — Datasets_PutTableInGroup

## Commonly confused with

### PowerBI 115 — Datasets_PutTable

This is the identical put-table capability, but scoped to the caller's own My Workspace rather than a specific named group.

Choose PowerBI 115 when: the table is in a push dataset in the caller's own My Workspace.
Choose this operation when: the table is in a push dataset in a specific named workspace identified by `groupId`.

### PowerBI 114 — Datasets_GetTables

Reads table schemas from My Workspace rather than replacing a table's schema in a group.

Choose PowerBI 114 when: you want to see current tables in a My Workspace push dataset.
Choose this operation when: overwriting a table's schema in a specific workspace's push dataset.

### PowerBI 187 — Datasets_GetTablesInGroup

Reads the table list for the group-scoped push dataset rather than replacing a table's schema.

Choose PowerBI 187 when: you want to see the current tables in that workspace's push dataset.
Choose this operation when: you need to overwrite one of those tables' schema, not just view it.

### PowerBI 116 — Datasets_DeleteRows

Deletes rows from a My Workspace table rather than changing schema in a group.

Choose PowerBI 116 when: clearing row data from a My Workspace push-dataset table.
Choose this operation when: redefining a table's schema in a group-scoped push dataset.

### PowerBI 189 — Datasets_DeleteRowsInGroup

Deletes all rows from a table in the specified workspace rather than changing its schema.

Choose PowerBI 189 when: clearing row data from a table in the workspace's push dataset.
Choose this operation when: you need to change that table's columns or measures, not just clear its data.

### PowerBI 117 — Datasets_PostRows

Adds rows to a My Workspace table rather than changing schema in a group.

Choose PowerBI 117 when: appending rows to a My Workspace push-dataset table.
Choose this operation when: redefining a table's schema in a group-scoped push dataset.

### PowerBI 190 — Datasets_PostRowsInGroup

Adds new rows to a table in the specified workspace rather than replacing its schema.

Choose PowerBI 190 when: appending new data rows to a table in the workspace's push dataset.
Choose this operation when: you need to change that table's structure, not just add data to it.
