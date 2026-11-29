---
plane: Fabric
spotultra_id: "425"
operation_id: Tables_ListTables
capability: lakehouse/tables/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 425 — Tables_ListTables

## Commonly confused with

### OneLake 64 — OneLakeDelta_ListTables

This lists the tables of one schema of a Fabric item through the OneLake table API for Delta. It works on a schema-enabled lakehouse, which refuses this operation, and on a lakehouse without schemas, where the API answers with a fixed `dbo` schema.

Choose OneLake 64 when: the lakehouse has schemas enabled, or the tables of one named schema are wanted.
Choose this operation when: the lakehouse has no schemas and each table's type, OneLake location and format are wanted.

### OneLake 62 — OneLakeDelta_ListSchemas

This lists the schemas of a Fabric item through the OneLake table API for Delta, the first step of listing every table of a schema-enabled lakehouse.

Choose OneLake 62 when: every table of a schema-enabled lakehouse is wanted: list its schemas, then each schema's tables with OneLake 64.
Choose this operation when: the lakehouse has no schemas, so one call lists its tables.

### Fabric 424 — Tables_Load_Schema_Table_(beta)

This sibling writes data into a table under a named schema in a schema-enabled lakehouse — it changes table content, and requires knowing the specific table and schema you want to load, plus opting into a beta query parameter.

Choose Fabric 424 when: data needs to be loaded into a specific table that lives under a named schema in a schema-enabled lakehouse.
Choose this operation when: the goal is only to see which tables exist in a lakehouse, with no data being loaded or changed.

### Fabric 426 — Tables_LoadTable

This sibling writes data into an existing lakehouse table addressed directly by table name — it changes table content rather than reading table metadata.

Choose Fabric 426 when: data needs to be loaded into a specific, already-known table.
Choose this operation when: the tables in the lakehouse aren't yet known, or a complete list of them is needed rather than the contents of one.
