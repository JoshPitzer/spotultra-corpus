---
plane: Fabric
spotultra_id: "462"
operation_id: Items_GetMirroredDatabaseDefinition
capability: mirroring/mirrored-database/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 462 — Items_GetMirroredDatabaseDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Retrieves the full public definition of one specific mirrored database — the structured mirroring configuration (its definition parts, such as `mirroring.json`) that determines what the item mirrors and how. Where the basic get operation returns only the item's metadata and summary properties (name, description, OneLake tables path, SQL endpoint), this operation returns the definition content itself.

This is a long-running operation issued as an HTTP POST rather than a GET, because retrieving and packaging a definition can take time; the call may complete immediately with a `200` response or return a `202` in-progress response that must be polled to completion via the returned operation ID.

## What it returns or changes

Returns a `MirroredDatabaseDefinitionResponse` containing a `definition` object made up of an optional `format` and a `parts` array. Each part has a `path` (for example, `mirroring.json` or `.platform`), a `payload` (typically inline base64-encoded content), and a `payloadType`. The optional `format` query parameter can request a specific definition format. This operation only reads the definition; it does not alter the mirrored database.

## Who can call it and at what scope

The result is scoped to the single mirrored database identified in the path, within the workspace named by `workspaceId` — not tenant-wide. The caller must have *read and write* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.ReadWrite.All` or `Item.ReadWrite.All` — notably there is no read-only scope alternative for this operation. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Supports long-running operations, so a `202 Accepted` response with `Location`, `x-ms-operation-id`, and `Retry-After` headers may need to be polled. A `429` response includes a `Retry-After` header. Common error: `OperationNotSupportedForItem` — operation not supported for the requested item.
