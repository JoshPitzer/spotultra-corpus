---
plane: Fabric
spotultra_id: "460"
operation_id: Items_GetMirroredDatabase
capability: mirroring/mirrored-database/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 460 — Items_GetMirroredDatabase

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "460"` on the Fabric plane. The `parameters` array lists only the required `workspaceId` and `mirroredDatabaseId` path parameters — no query parameters and no body. The 200 response schema is `mirroredDatabase.MirroredDatabase`, the same item shape returned by the list operation's `value` entries.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Returns properties of the specified mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["get"].description`)
Required Delegated Scopes: MirroredDatabase.Read.All or MirroredDatabase.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/items/get-mirrored-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}`.
Response `200 OK` returns a `MirroredDatabase` object: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and `properties` (`oneLakeTablesPath`, `sqlEndpointProperties`, `defaultSchema`).
`429 Too Many Requests` returns a `Retry-After` header.
Common error code: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
