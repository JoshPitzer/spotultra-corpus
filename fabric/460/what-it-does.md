---
plane: Fabric
spotultra_id: "460"
operation_id: Items_GetMirroredDatabase
capability: mirroring/mirrored-database/get
method: GET
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 460 — Items_GetMirroredDatabase

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the properties of one specific mirrored database item, identified by `mirroredDatabaseId`, within the given workspace. This is the single-item counterpart to listing: where listing enumerates every mirrored database in a workspace, this operation targets exactly one already-known item and returns its current metadata and mirroring-related properties.

It returns basic item properties and the mirrored database's `properties` block — including the OneLake path to its mirrored tables and its SQL endpoint's connection details — but not the item's full mirroring definition (the pipeline configuration) and not its live mirroring or table-level status.

## What it returns or changes

Returns a `MirroredDatabase` object with `id`, `displayName`, `description`, `type` (`MirroredDatabase`), `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`, and a `properties` object holding `oneLakeTablesPath`, `sqlEndpointProperties` (connection string, ID, provisioning status), and `defaultSchema` (when default-schema is enabled in the item's definition). This is a read operation; it changes no tenant state.

## Who can call it and at what scope

The result is scoped to the single mirrored database identified in the path — not tenant-wide and not the whole workspace's item set. The caller must have *read* permissions for that specific mirrored database. Required delegated scope: `MirroredDatabase.Read.All` or `MirroredDatabase.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — yes.

## Limitations

A `429` response includes a `Retry-After` header. Common error: `ItemNotFound` — the requested item was not found. None else stated.
