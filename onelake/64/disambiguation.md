---
plane: OneLake
spotultra_id: "64"
operation_id: OneLakeDelta_ListTables
capability: onelake/table-delta/list-tables
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/tables
host: onelake.table.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 64 — OneLakeDelta_ListTables

## Commonly confused with

No other admitted OneLake operation shares this operation's method and route; the query and header identity members captured on this operation's own contract are what select it at dispatch.

### Fabric 425 — Tables_ListTables

This lists a lakehouse's tables through the Fabric lakehouse API, with each table's type, OneLake location and format, but only for a lakehouse without schemas: a schema-enabled lakehouse refuses it with 400 `UnsupportedOperationForSchemasEnabledLakehouse`.

Choose Fabric 425 when: the lakehouse has no schemas and the table type, location and format are wanted.
Choose this operation when: the lakehouse has schemas enabled, or the tables of one named schema are wanted.

### OneLake 62 — OneLakeDelta_ListSchemas

This lists the schemas of the same item, not their tables.

Choose OneLake 62 when: the schema names are not known yet, as for an inventory of every table.
Choose this operation when: the schema is known and its tables are wanted.
