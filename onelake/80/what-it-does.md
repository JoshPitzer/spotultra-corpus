---
plane: OneLake
spotultra_id: "80"
operation_id: OneLakeTable_DiscoverEndpoints
capability: onelake/table-api/discover-endpoints
method: GET
path: /api/v2/{workspaceId}/{itemId}/endpoints
host: onelake.table.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 80 — OneLakeTable_DiscoverEndpoints

## Operation

GET `/api/v2/{workspaceId}/{itemId}/endpoints` — OneLake plane, `onelake.table.fabric.microsoft.com`.

## What it does

Returns the ways an application or agent can connect to one Fabric item, grouped by engine, with the token audience for each connection and any hosted MCP servers, local MCP servers and agent skills. Preview.

## What it returns or changes

A `200 OK` JSON response with the resolved `workspace` (id and name) and an `items` array containing the addressed item: its name, OneLake and Fabric item types, whether it has schemas and supports tables, and an `engines` array. Each engine can list direct `endpoints` (a type, a connection value, an `auth.audience`, tags and properties), hosted `mcpServers`, `localMcpServers` and `skills`. It only describes connections: it runs no query, returns no rows and grants no access. Nothing is changed.

## Who can call it and at what scope

Call it with a Microsoft Entra bearer token for the Azure Storage audience (`https://storage.azure.com/`), not a Fabric API token, as a user or a service principal with access to the item. The request is scoped to one item in one workspace. Each returned connection names its own `auth.audience`; get a separate token for that audience before using it.

## Limitations

- In preview; behaviour can change.
- The documentation also allows addressing by workspace and item names (with the item-type suffix), but the two must not be mixed; a mixed or suffix-less request gives `400 Bad Request`.
- What is returned depends on the item; optional properties can be missing and lists can be empty. The documentation does not list the engines returned for each item type.
- `recommended` is a hint and tags describe capabilities; neither is a permission. Don't infer availability from the item type, or priority from array order.
- A semantic model whose OneLake integration is off can return `404` even though it exists.
- New engines and properties can appear; ignore entries you don't recognise.
