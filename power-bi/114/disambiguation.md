---
plane: PowerBI
spotultra_id: "114"
operation_id: Datasets_GetTables
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 114 — Datasets_GetTables

## Commonly confused with

### PowerBI 187 — Datasets_GetTablesInGroup

This is the identical get-tables capability, but scoped to a dataset inside a specific named group/workspace addressed by a `groupId` path segment, rather than the caller's own My Workspace.

Choose PowerBI 187 when: the dataset whose tables you need lives in a specific named workspace (group), not the caller's My Workspace.
Choose this operation when: the dataset is in the caller's own My Workspace and no workspace ID needs to be supplied.

### PowerBI 115 — Datasets_PutTable

Replaces a table's schema and metadata entirely rather than reading the current table list.

Choose PowerBI 115 when: you need to overwrite an existing push-dataset table's columns, measures, or metadata in My Workspace.
Choose this operation when: you only need to read the current table list and schema, not change it.

### PowerBI 188 — Datasets_PutTableInGroup

The group-scoped variant of replacing a table's schema.

Choose PowerBI 188 when: you need to overwrite a table's schema for a push dataset that lives in a specific named workspace.
Choose this operation when: you're reading table schemas from My Workspace, not overwriting them in a group.

### PowerBI 116 — Datasets_DeleteRows

Removes all rows from a table rather than reading table schemas.

Choose PowerBI 116 when: you need to clear all data rows out of a My Workspace push-dataset table.
Choose this operation when: you want to see the table's current schema, not delete its data.

### PowerBI 189 — Datasets_DeleteRowsInGroup

The group-scoped variant of deleting rows.

Choose PowerBI 189 when: you need to clear rows from a table in a push dataset that lives in a specific named workspace.
Choose this operation when: you're listing table schemas in My Workspace, not deleting row data in a group.

### PowerBI 117 — Datasets_PostRows

Adds new rows of data to a table rather than reading table schemas.

Choose PowerBI 117 when: you need to push new data rows into a My Workspace push-dataset table.
Choose this operation when: you want the table list and schema, not to add data.

### PowerBI 190 — Datasets_PostRowsInGroup

The group-scoped variant of adding rows.

Choose PowerBI 190 when: you need to push new rows into a table in a push dataset that lives in a specific named workspace.
Choose this operation when: you're reading table schemas from My Workspace, not adding rows in a group.
