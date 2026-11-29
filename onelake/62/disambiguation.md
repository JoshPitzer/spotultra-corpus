---
plane: OneLake
spotultra_id: "62"
operation_id: OneLakeDelta_ListSchemas
capability: onelake/table-delta/list-schemas
method: GET
path: /delta/{workspace}/{item}/api/2.1/unity-catalog/schemas
host: onelake.table.fabric.microsoft.com
is_write: false
document: disambiguation
---
# OneLake 62 — OneLakeDelta_ListSchemas

## Commonly confused with

No other admitted OneLake operation shares this operation's method and route; the query and header identity members captured on this operation's own contract are what select it at dispatch.

### OneLake 64 — OneLakeDelta_ListTables

This lists the tables of one schema of the same item.

Choose OneLake 64 when: the schema is known and its tables are wanted.
Choose this operation when: the schemas are not known yet, as for an inventory of every table of a schema-enabled lakehouse.

### Fabric 425 — Tables_ListTables

This lists a lakehouse's tables through the Fabric lakehouse API, but only for a lakehouse without schemas: a schema-enabled lakehouse refuses it with 400 `UnsupportedOperationForSchemasEnabledLakehouse`.

Choose Fabric 425 when: the lakehouse has no schemas, so one call lists its tables.
Choose this operation when: the lakehouse has schemas enabled and every table is wanted.
