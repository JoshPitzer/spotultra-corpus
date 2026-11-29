---
plane: Fabric
spotultra_id: "175"
operation_id: Items_ListCosmosDBDatabases
capability: databases/cosmos-db-database/list
method: GET
path: /v1/workspaces/{workspaceId}/cosmosDbDatabases
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 175 — Items_ListCosmosDBDatabases

## Operation

GET `/v1/workspaces/{workspaceId}/cosmosDbDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of Cosmos DB databases from a specified Fabric workspace. It is a read-only inventory call: given a workspace ID, it returns every Cosmos DB database item that exists in that workspace, unless narrowed by the optional parameters.

By default the listing is recursive, walking the workspace's folder and its nested folders and including every Cosmos DB database found anywhere inside. A caller can narrow the scope with `rootFolderId`, which limits results to a specific folder rather than the whole workspace, or turn off recursion with `recursive=false` to list only items directly in the target folder rather than descending into nested folders.

The result set is paginated. When more items exist than fit in a single response, the response carries a `continuationToken` and `continuationUri`; passing the `continuationToken` back as a query parameter retrieves the next page.

## What it returns or changes

Each returned item includes its ID, display name, description, item type, workspace ID, folder ID, applied tags, default identity, and sensitivity label, plus Cosmos DB database-specific properties: `serverFqdn` (the Cosmos DB database server's fully qualified domain name) and `databaseName` (the database name, set automatically from the display name at creation and not changeable afterward). The optional `recursive` and `rootFolderId` parameters change which items are included in the response; `continuationToken` changes which page of results is returned. Nothing about tenant state changes — this is a read-only call.

## Who can call it and at what scope

Results are scoped to the specified workspace, not tenant-wide: the caller must hold at least a *viewer* workspace role on that workspace to see its Cosmos DB databases. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. The API supports both user identities and service principal / managed identity callers.

## Limitations

The service enforces a rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how long to wait before retrying. Results are paginated via `continuationToken`/`continuationUri`. No other limitations are stated.
