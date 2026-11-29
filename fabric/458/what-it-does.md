---
plane: Fabric
spotultra_id: "458"
operation_id: Items_CreateMirroredDatabase
capability: mirroring/mirrored-database/create
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 458 — Items_CreateMirroredDatabase

## Operation

POST `/v1/workspaces/{workspaceId}/mirroredDatabases` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Creates a new mirrored database item in the specified Fabric workspace. A mirrored database is the Fabric item that continuously mirrors an external database's data into OneLake, and this operation is how that item first comes into existence.

Unlike creation flows that allow an empty shell to be created and configured later, this operation does not support creating a mirrored database without a definition: the request body's `definition` field is required alongside `displayName`, so the mirroring configuration (expressed as a set of definition parts) must be supplied at creation time. The optional `folderId` places the new item in a specific workspace folder rather than the workspace root, and an optional `sensitivityLabelSettings` object can apply a sensitivity label to the new item as part of creation.

This operation only creates the item and its definition; it does not itself start the mirroring process — that is a separate lifecycle action.

## What it returns or changes

Creates a new `MirroredDatabase` item in the workspace and returns it in the `201 Created` response, including its newly assigned `id`, `displayName`, `description`, `type`, and `workspaceId`. The request body accepts: `displayName` (required), `definition` (required — the mirroring definition's parts), `description` (optional, up to 256 characters), `folderId` (optional, defaults to the workspace root), and `sensitivityLabelSettings` (optional, applies a sensitivity label using an apply-or-fail or ignore strategy).

## Who can call it and at what scope

The effect is scoped to the single workspace identified by `workspaceId` — a new item is added to that workspace only, not tenant-wide. The caller must have a *contributor* workspace role on that workspace. Required delegated scope: `MirroredDatabase.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

Not a long-running operation per the spec. A `429` response includes a `Retry-After` header. Common errors: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — the display name is already used in the workspace; `CorruptedPayload` — the provided definition payload is corrupted; `WorkspaceItemsLimitExceeded` — the workspace's item limit has been reached.
