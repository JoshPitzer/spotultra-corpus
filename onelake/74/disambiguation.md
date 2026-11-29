---
plane: OneLake
spotultra_id: "74"
operation_id: OneLakeIceberg_NamespaceExists
capability: onelake/table-iceberg/check-namespace
method: HEAD
path: /iceberg/v1/{prefix}/namespaces/{namespace}
host: onelake.table.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 74 — OneLakeIceberg_NamespaceExists

## Commonly confused with

### OneLake 69 — OneLakeIceberg_GetNamespace

Same route with GET: returns the schema's details, such as its location, instead of only a status.

Choose OneLake 69 when: you need the schema's properties, not just whether it exists.

### OneLake 70 — OneLakeIceberg_ListNamespaces

Lists every schema in the data item.

Choose OneLake 70 when: you don't know the schema name, or need all of them.

### OneLake 65 — OneLakeDelta_SchemaExists

The same existence check through the Delta (Unity Catalog-compatible) endpoint, addressed by workspace and item rather than an Iceberg prefix.

Choose OneLake 65 when: your client uses the Delta metadata API.

### OneLake 75 — OneLakeIceberg_TableExists

Checks for a table rather than a schema.

Choose OneLake 75 when: the question is whether a table exists.
