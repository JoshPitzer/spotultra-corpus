---
plane: PowerBI
spotultra_id: "115"
operation_id: Datasets_PutTable
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 115 — Datasets_PutTable

## Commonly confused with

### PowerBI 188 — Datasets_PutTableInGroup

This is the identical put-table capability, scoped to a dataset in a specific named group/workspace using an explicit workspace ID.

Choose PowerBI 188 when: the table you need to redefine belongs to a push dataset in a specific named workspace.
Choose this operation when: the table is in a push dataset in the caller's own My Workspace.

### PowerBI 114 — Datasets_GetTables

Reads the current table list and schema rather than replacing a table's schema.

Choose PowerBI 114 when: you only want to see the current table names and any returned metadata in a My Workspace push dataset.
Choose this operation when: you need to overwrite an existing table's schema, not just read it.

### PowerBI 187 — Datasets_GetTablesInGroup

Reads the table list for a group-scoped push dataset rather than replacing a table's schema.

Choose PowerBI 187 when: you want to see the current tables in a push dataset located in a specific workspace.
Choose this operation when: you need to overwrite a table's schema in your own My Workspace push dataset.

### PowerBI 116 — Datasets_DeleteRows

Deletes all rows of data from a table rather than changing its schema.

Choose PowerBI 116 when: you want to clear a table's data without touching its column definitions.
Choose this operation when: you need to change the table's columns, measures, or metadata, not just clear its data.

### PowerBI 189 — Datasets_DeleteRowsInGroup

Deletes all rows from a table in a specific workspace rather than changing its schema.

Choose PowerBI 189 when: clearing row data from a table in a group-scoped push dataset.
Choose this operation when: redefining a table's schema in your own My Workspace push dataset.

### PowerBI 117 — Datasets_PostRows

Adds new rows of data rather than replacing the table's schema.

Choose PowerBI 117 when: appending new data rows to an existing table without changing its structure.
Choose this operation when: you need to change the table's columns, measures, or metadata.

### PowerBI 190 — Datasets_PostRowsInGroup

Adds new rows to a table in a specific workspace rather than replacing its schema.

Choose PowerBI 190 when: appending new rows to a table in a group-scoped push dataset.
Choose this operation when: redefining a table's schema in your own My Workspace push dataset.
