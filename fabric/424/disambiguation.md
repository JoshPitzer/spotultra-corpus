---
plane: Fabric
spotultra_id: "424"
operation_id: Tables_Load_Schema_Table_(beta)
capability: lakehouse/tables/load-schema-table
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/schemas/{schemaName}/tables/{tableName}/load?beta=true
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 424 — Tables_Load_Schema_Table_(beta)

## Commonly confused with

### Fabric 425 — Tables_ListTables

This sibling only reads and returns the list of tables that already exist in a lakehouse; it loads no data and changes nothing.

Choose Fabric 425 when: the goal is to see what tables exist in a lakehouse, not to add or replace data in one of them.
Choose this operation when: the goal is to load data into a specific table that belongs to a named schema in a schema-enabled lakehouse.

### Fabric 426 — Tables_LoadTable

This sibling loads data into an existing lakehouse table addressed directly by table name, for lakehouses that are not organized into named schemas — it does not take a schema name and is not a beta-gated call.

Choose Fabric 426 when: the target table is addressed directly by its table name, without a schema in the path, and the standard (non-beta) load-table API is preferred.
Choose this operation when: the target table lives under a named schema in a schema-enabled lakehouse, and the schema name is part of how the table is addressed.
