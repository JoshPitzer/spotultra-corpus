---
plane: Fabric
spotultra_id: "425"
operation_id: Tables_ListTables
capability: lakehouse/tables/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/tables
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 425 — Tables_ListTables

## Use this when

Only for a lakehouse without schemas. A schema-enabled lakehouse refuses this operation with 400 `UnsupportedOperationForSchemasEnabledLakehouse`; list its tables with OneLake 64 (`OneLakeDelta_ListTables`) for a named schema, or for every table list the schemas with OneLake 62 (`OneLakeDelta_ListSchemas`) and then each schema's tables with OneLake 64.

- You want to see what tables currently exist in a lakehouse without schemas before deciding what to load, query, or change.
- You need each table's name, type (Managed or External), storage location, and format without opening the lakehouse in the portal.
- You're building an inventory or catalog of the tables inside one or more lakehouses that have no schemas.
- You want to check whether a specific table already exists in a lakehouse before trying to create or load into it.
- You need to page through a large lakehouse's full table list programmatically, following continuation tokens until everything has been retrieved.
- You want to confirm a table's storage format (for example, whether it's Delta) or whether it's Managed or External before working with it further.
