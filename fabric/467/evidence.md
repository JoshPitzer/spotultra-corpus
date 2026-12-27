---
plane: Fabric
spotultra_id: "467"
operation_id: Items_UpdateMirroredDatabaseDefinition
capability: mirroring/mirrored-database/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 467 — Items_UpdateMirroredDatabaseDefinition

## Spec source

`tools/sources/authoring/mirroring/actions/mirrored-database.json` — the operation located by `"x-spotultra-spotultra-id": "467"` on the Fabric plane. The `parameters` array has the required `workspaceId` and `mirroredDatabaseId` path parameters and a required `"in": "body"` parameter, `updateMirroredDatabaseDefinitionRequest`, typed as `mirroredDatabase.UpdateMirroredDatabaseDefinitionRequest`, whose only property, `definition` (`mirroredDatabase.MirroredDatabaseDefinition`), is required. The operation is marked `"x-ms-fabric-sdk-long-running-operation": true` and returns `200` (no schema) or `202` (in-progress, with `Location`, `x-ms-operation-id`, `Retry-After` headers).

## Documentation sources

### `tools/sources/authoring/mirroring/actions/mirrored-database.json` (spec record)

Permissions: the caller must have *read and write* permissions for the mirrored database. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: MirroredDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mirroreddatabase/items/update-mirrored-database-definition

Overrides the definition for the specified mirrored database. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/updateDefinition`.
Request body: `definition` (required, `MirroredDatabaseDefinition` — a `format` and a `parts` array, each part carrying `path`, `payload`, and `payloadType`).
Response `200 OK` — request completed successfully, no response body.
`202 Accepted` — update definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
`429 Too Many Requests` returns a `Retry-After` header.
Common error codes: `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.

## Service behaviour

On 2026-12-23 and 2026-12-24 (UTC), in a development tenant, updates of a running mirror that changed or left out the default schema, changed the source type or added a database were refused with 400 `InvalidPropertyChangeInMirroringDefinition`; the message names source type, connection, database and default schema. After a stop, adding a default schema was accepted. Other settings left out of an accepted update were gone.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, updates succeeded.
