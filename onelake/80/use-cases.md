---
plane: OneLake
spotultra_id: "80"
operation_id: OneLakeTable_DiscoverEndpoints
capability: onelake/table-api/discover-endpoints
method: GET
path: /api/v2/{workspaceId}/{itemId}/endpoints
host: onelake.table.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 80 — OneLakeTable_DiscoverEndpoints

## 1. Connect an agent to a lakehouse

An agent knows a lakehouse from fabric/343. It calls onelake/80, finds the engine marked as recommended, picks a hosted MCP server whose tags include `read`, gets a token for that server's `auth.audience`, and connects to the returned URL.

## 2. Build a SQL connection

A reporting tool calls onelake/80 for a lakehouse, takes the `SQLConnectionString` entry's server, database name and port, and authenticates for that entry's audience instead of deriving the database name from the item name.

## 3. Find the Iceberg catalog

A data tool calls onelake/80 to read the Iceberg endpoint and its configuration URL for an item, then calls onelake/71 to get the catalog prefix before listing tables with onelake/68.
