---
plane: OneLake
spotultra_id: "80"
operation_id: OneLakeTable_DiscoverEndpoints
capability: onelake/table-api/discover-endpoints
method: GET
path: /api/v2/{workspaceId}/{itemId}/endpoints
host: onelake.table.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 80 — OneLakeTable_DiscoverEndpoints

## Use this when

- I want to know how to connect to a lakehouse: SQL endpoint, Spark, DFS, Blob or the table catalogs.
- My agent needs the recommended MCP server for a Fabric item and the token audience it expects.
- I want a SQL connection's server, database name and port for an item without hard-coding them.
- I want to find the Iceberg or Delta catalog URL for an item.
