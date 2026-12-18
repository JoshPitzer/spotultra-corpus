---
plane: Fabric
spotultra_id: "461"
operation_id: Items_UpdateMirroredDatabase
capability: mirroring/mirrored-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 461 — Items_UpdateMirroredDatabase

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "461"` on the Fabric plane. The `parameters` array has the required `workspaceId` and `mirroredDatabaseId` path parameters and a required `"in": "body"` parameter, `updateMirroredDatabaseRequest`, typed as `mirroredDatabase.UpdateMirroredDatabaseRequest`. That schema has exactly two optional properties — `displayName` and `description` — confirming this operation covers only basic item metadata, not the mirroring definition itself (which is a separate schema, `mirroredDatabase.MirroredDatabaseDefinition`, used only by the create, get-definition, and update-definition operations). The 200 response schema is `mirroredDatabase.MirroredDatabase`.

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Updates the properties of the specified mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["patch"].description`)
Required Delegated Scopes: MirroredDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/items/update-mirrored-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}`.
Request body fields: `displayName` (optional, must follow item-type naming rules) and `description` (optional, max 256 characters) — the documented `UpdateMirroredDatabaseRequest` has no other fields.
Response `200 OK` returns the updated `MirroredDatabase` object.
`429 Too Many Requests` returns a `Retry-After` header.
Common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `mirroredDatabase.UpdateMirroredDatabaseRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `mirroredDatabase/swagger.json` paths["/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
