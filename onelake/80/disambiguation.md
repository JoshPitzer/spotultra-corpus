---
plane: OneLake
spotultra_id: "80"
operation_id: OneLakeTable_DiscoverEndpoints
capability: onelake/table-api/discover-endpoints
method: GET
path: /api/v2/{workspaceId}/{itemId}/endpoints
host: onelake.table.fabric.microsoft.com
is_write: false
document: disambiguation
---

# OneLake 80 — OneLakeTable_DiscoverEndpoints

## Commonly confused with

### OneLake 71 — OneLakeIceberg_GetConfiguration

Returns the Iceberg catalog configuration and the `prefix` for one data item; it covers only the Iceberg catalog.

Choose OneLake 71 when: you already know you will use the Iceberg catalog and need its prefix.

### Fabric 343 — Items_ListItems

Lists the items in a workspace with their ids and types, but no connection details.

Choose Fabric 343 when: you need to find the item first.

### OneLake 48 — FileSystem_GetProperties

Returns a workspace's storage properties over DFS; it does not describe connections.

Choose OneLake 48 when: you need storage-level properties of a workspace.
