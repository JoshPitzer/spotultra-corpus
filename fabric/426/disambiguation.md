---
plane: Fabric
spotultra_id: "426"
operation_id: Tables_LoadTable
capability: lakehouse/tables/load
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables/{tableName}/load
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 426 — Tables_LoadTable

## Commonly confused with

### Fabric 424 — Tables_Load_Schema_Table_(beta)

This sibling loads data into a table addressed by both a schema name and a table name, for schema-enabled lakehouses, and requires opting into a required `beta` query parameter.

Choose Fabric 424 when: the target table lives under a named schema in a schema-enabled lakehouse, and the schema name is part of how the table is addressed.
Choose this operation when: the target table is addressed directly by its table name, without a schema in the path, in a lakehouse without schemas; a schema-enabled lakehouse refuses this operation with 400 `UnsupportedOperationForSchemasEnabledLakehouse`.

### Fabric 425 — Tables_ListTables

This sibling only reads and returns the list of tables that already exist in a lakehouse; it loads no data and changes nothing.

Choose Fabric 425 when: the goal is to see what tables exist in a lakehouse, not to add or replace data in one of them.
Choose this operation when: the goal is to load data into a specific, already-known table by its table name.
