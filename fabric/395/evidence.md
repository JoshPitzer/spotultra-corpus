---
plane: Fabric
spotultra_id: "395"
operation_id: Items_GetKQLDatabase
capability: kql/kql-database/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 395 — Items_GetKQLDatabase

## Spec source

`tools/sources/authoring/kql/actions/kql-database.json` — the operation located by `"x-spotultra-spotultra-id": "395"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-database.json` (spec record)

Returns properties of the specified KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["get"].description`)
Required Delegated Scopes: KQLDatabase.Read.All or KQLDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/items/get-kql-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}`.
200 OK response returns a `KQLDatabase` object with `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (`parentEventhouseItemId`, `queryServiceUri`, `ingestionServiceUri`, `databaseType`).
429 Too Many Requests returns a `Retry-After` header. Other status codes: common error code `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `kqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
