---
plane: Fabric
spotultra_id: "468"
operation_id: Items_ListMirroredWarehouses
capability: mirroring/mirrored-warehouse/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredWarehouses
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 468 — Items_ListMirroredWarehouses

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredWarehouses` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Returns the list of Mirrored Warehouse items that exist in one workspace. A Mirrored Warehouse is a distinct Fabric item type (`MirroredWarehouse`), separate from a plain Warehouse item, and this operation enumerates only items of that type within the workspace named by `workspaceId`. By default it lists items recursively through the workspace's folder structure, but it can be scoped to a single folder, or a subtree rooted at a specific folder, using the optional `recursive` and `rootFolderId` query parameters.

The operation supports pagination through an optional `continuationToken` query parameter, so a workspace containing many mirrored warehouses can be read across multiple requests. Nothing in the spec or documentation describes creating, updating, or deleting mirrored warehouses through this operation — its only function is to read the list of items that already exist.

## What it returns or changes

Returns a `MirroredWarehouses` object: a `value` array of `MirroredWarehouse` items plus pagination fields (`continuationToken`, `continuationUri`). Each item carries the standard item-level fields: `id`, `displayName`, `description`, `type` (always `MirroredWarehouse` for entries in this list), `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, and `sensitivityLabel`. The `recursive` parameter controls whether nested-folder items are included (default: true); `rootFolderId` narrows the listing to one folder subtree instead of the whole workspace. This is a read operation: it changes no tenant state.

## Who can call it and at what scope

Results are scoped to the single workspace named by `workspaceId`, optionally narrowed further to one folder — not tenant-wide. The caller must have a *viewer* workspace role. Required delegated scope: `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities: user — yes; service principal and managed identity — no.

## Limitations

Supports pagination via `continuationToken`/`continuationUri`. Service principal and managed identity callers are not supported — only user identities can call this operation. Common error code `InvalidItemType` is returned for an invalid item type. A `429` response includes a `Retry-After` header.
