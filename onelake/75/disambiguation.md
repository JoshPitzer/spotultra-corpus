---
plane: OneLake
spotultra_id: "75"
operation_id: OneLakeIceberg_TableExists
capability: onelake/table-iceberg/check-table
method: HEAD
path: /iceberg/v1/{prefix}/namespaces/{namespace}/tables/{table}
host: onelake.table.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 75 — OneLakeIceberg_TableExists

## Commonly confused with

### OneLake 67 — OneLakeIceberg_GetTable

Same route with GET: returns the table's full Iceberg metadata.

Choose OneLake 67 when: you need the table's schema, snapshots or location.

### OneLake 68 — OneLakeIceberg_ListTables

Lists every table in a schema.

Choose OneLake 68 when: you don't know the table name, or need all of them.

### OneLake 66 — OneLakeDelta_TableExists

The same existence check through the Delta (Unity Catalog-compatible) endpoint.

Choose OneLake 66 when: your client uses the Delta metadata API.

### OneLake 74 — OneLakeIceberg_NamespaceExists

Checks for a schema rather than a table.

Choose OneLake 74 when: the question is whether the schema exists.
