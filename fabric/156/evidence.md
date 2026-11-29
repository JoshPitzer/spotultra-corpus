---
plane: Fabric
spotultra_id: "156"
operation_id: Discovery_DiscoverSchemas
capability: mirroring/discovery/discover-schemas
method: GET
path: /v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 156 — Discovery_DiscoverSchemas

## Spec source

`tools/sources/authoring/mirroring/actions/discovery.json` — the operation located by `"x-spotultra-spotultra-id": "156"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/discovery.json` (spec record)

Returns a list of schemas in the given catalog from Unity Catalog. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas"]["get"].summary`)
Note: "Mirrored Azure Databricks Catalog item is currently in Preview." (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas"]["get"].description`)
Permissions: the caller must have *viewer* or higher workspace role. (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas"]["get"].description`)
URI parameters: `workspaceId` (path, required, uuid); `catalogName` (path, required, string) — "The catalog name." (`paths["/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas"]["get"].parameters[1].description`); `databricksWorkspaceConnectionId` (query, required, uuid); `continuationToken` (query, optional); `maxResults` (query, optional, integer).

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroredazuredatabrickscatalog/discovery/discover-schemas

Required Delegated Scopes: `Workspace.Read.All` or `Workspace.ReadWrite.All` or `DatabricksCatalog.Read.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas?databricksWorkspaceConnectionId={databricksWorkspaceConnectionId}`, with optional `continuationToken` and `maxResults`.
Responses: 200 OK returns `DatabricksSchemas` (a `value` array of `DatabricksSchema` objects, each with `name`, `storageLocation`, `fullName` in the form `catalog_name.schema_name`). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `OperationNotSupportedForItem`, `CorruptedPayload`.
Sample response: a 200 whose `value` array holds `DatabricksSchema` objects for the requested `{catalogName}`, each with the always-present strings `name` and `fullName` and the optional string `storageLocation`.

## Upstream change

The spec copy was brought to `mirroredAzureDatabricksCatalog/swagger.json` paths["/workspaces/{workspaceId}/azureDatabricks/catalogs/{catalogName}/schemas"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[Error.moreDetails].items.members[+parameters]`
- `response.variants[200].members[+Error.parameters]`
