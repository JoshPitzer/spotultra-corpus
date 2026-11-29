---
plane: OneLake
spotultra_id: "77"
operation_id: OneLakeIceberg_CommitTable
capability: onelake/table-iceberg/commit-table-updates
method: POST
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: true
document: disambiguation
---

# OneLake 77 — OneLakeIceberg_CommitTable

## Commonly confused with

### OneLake 76 — OneLakeIceberg_CreateTable

Creates a new table; commit changes a table that already exists.

Choose OneLake 76 when: the table doesn't exist yet.

### OneLake 82 — OneLakeTable_SetAdditionalMetadata

Sets descriptions and tags for a table and its columns through a separate metadata route; it doesn't touch Iceberg snapshots or schema and also works through shortcuts.

Choose OneLake 82 when: you want to document a table, not change its Iceberg metadata.

### OneLake 67 — OneLakeIceberg_GetTable

Reads the table's current metadata without changing it.

Choose OneLake 67 when: you only need to read the table state, for example before building a commit.

### OneLake 78 — OneLakeIceberg_DropTable

Removes the table and deletes its data.

Choose OneLake 78 when: you want the table gone rather than changed.
