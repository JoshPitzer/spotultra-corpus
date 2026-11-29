---
plane: Fabric
spotultra_id: "155"
operation_id: Discovery_DiscoverCatalogs
capability: mirroring/discovery/discover-catalogs
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 155 — Discovery_DiscoverCatalogs

## Spec source

`tools/sources/authoring/mirroring/actions/discovery.json` — the operation located by `"x-spotultra-spotultra-id": "155"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/discovery.json` (spec record)

Returns a list of catalogs from Unity Catalog. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs"]["get"].summary`)
Note: "Mirrored Azure Databricks Catalog item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs"]["get"].description`)
Permissions: the caller must have *viewer* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `databricksWorkspaceConnectionId` (query, required, uuid) — "The Databricks workspace connection ID." (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs"]["get"].parameters[1].description`); `continuationToken` (query, optional, string); `maxResults` (query, optional, integer).

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/discovery/discover-catalogs

Required Delegated Scopes: `Workspace.Read.All` or `Workspace.ReadWrite.All` or `DatabricksCatalog.Read.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/azureDatabricks/catalogs?databricksWorkspaceConnectionId={databricksWorkspaceConnectionId}`, with optional `continuationToken` and `maxResults`.
Responses: 200 OK returns `DatabricksCatalogs` (a `value` array of `DatabricksCatalog` objects, each with `name`, `catalogType`, `storageLocation`, `fullName`). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `OperationNotSupportedForItem`, `CorruptedPayload`.
Sample response: a 200 whose `value` array holds `DatabricksCatalog` objects, each carrying the always-present strings `name`, `catalogType`, `storageLocation` and `fullName`.

## Upstream change

The spec copy was brought to `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricks/catalogs"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[Error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[+Error.parameters]`
