---
plane: Fabric
spotultra_id: "458"
operation_id: Items_CreateMirroredDatabase
capability: mirroring/mirrored-database/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 458 — Items_CreateMirroredDatabase

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "458"` on the Fabric plane. The `parameters` array has the required `workspaceId` path parameter and an `"in": "body"` parameter, `createMirroredDatabaseRequest`, required and typed as `mirroredDatabase.CreateMirroredDatabaseRequest`. That schema marks both `displayName` and `definition` as `required`, confirming the operation always needs a definition payload — there is no empty-shell creation path. The operation is marked `"x-ms-fabric-sdk-long-running-operation": false`. The 201 response schema is `mirroredDatabase.MirroredDatabase`.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases"]["post"].description`)
Required Delegated Scopes: MirroredDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/items/create-mirrored-database

Creates a mirrored database in the specified workspace. This API does not support creating a mirrored database without a definition. To create a mirrored database with a definition, refer to the Mirrored database definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases`.
Request body: `displayName` (required, must follow item-type naming rules), `definition` (required, `MirroredDatabaseDefinition`), `description` (optional, max 256 characters), `folderId` (optional; if omitted the workspace itself is the folder), `sensitivityLabelSettings` (optional).
Response `201 Created` returns the new `MirroredDatabase` item.
`429 Too Many Requests` returns a `Retry-After` header.
Common error codes: `InvalidItemType` — Item type is invalid; `ItemDisplayNameAlreadyInUse` — Item display name is already used; `CorruptedPayload` — The provided payload is corrupted; `WorkspaceItemsLimitExceeded` — Workspace item limit exceeded.

## Upstream change

The spec copy was brought to `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
