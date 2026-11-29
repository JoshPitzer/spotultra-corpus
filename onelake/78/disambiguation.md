---
plane: OneLake
spotultra_id: "78"
operation_id: OneLakeIceberg_DropTable
capability: onelake/table-iceberg/drop-table
method: DELETE
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: true
document: disambiguation
---

# OneLake 78 — OneLakeIceberg_DropTable

## Commonly confused with

### OneLake 42 — Path_Delete

Deletes a file or folder through the DFS interface by path; it does not go through the table catalog.

Choose OneLake 42 when: you are deleting files or folders rather than a catalog table.

### OneLake 77 — OneLakeIceberg_CommitTable

Changes a table's metadata while keeping the table and its directory.

Choose OneLake 77 when: you want to change the table, not remove it.

### OneLake 75 — OneLakeIceberg_TableExists

Only checks whether a table exists.

Choose OneLake 75 when: you want to confirm the table is there (or gone) without deleting anything.
