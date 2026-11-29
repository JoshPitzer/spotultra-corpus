---
plane: Fabric
spotultra_id: "447"
operation_id: Items_ListMirroredCatalogs
capability: mirroring/mirrored-catalog/list
method: GET
path: /v1/workspaces/{workspaceId}/mirroredCatalogs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 447 — Items_ListMirroredCatalogs

## Operation

GET `/v1/workspaces/{workspaceId}/mirroredCatalogs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Mirrored Catalog items that exist in a specified Fabric workspace. A Mirrored Catalog is a Fabric item that mirrors an Iceberg REST Catalog — Microsoft's published example is a Dremio Iceberg REST Catalog — into OneLake. Only the catalog structure (namespaces and tables) is mirrored; the underlying data stays at the source and is accessed through OneLake shortcuts.

The call is scoped to one workspace at a time: it enumerates every Mirrored Catalog item that workspace contains, optionally restricted to a specific folder within it. It does not read or return the contents of any individual catalog's mirrored tables — it returns the item records themselves (display name, description, and mirroring properties).

## What it returns or changes

The response is a `MirroredCatalogs` object holding a `value` array of `MirroredCatalog` items. Each item carries `id`, `displayName`, `description`, `type` (`MirroredCatalog`), `workspaceId`, and a `properties` block with `sourceType` (e.g. `DremioIcebergCatalog`), `connectionId`, `scope` (the mirrored namespace hierarchy), `oneLakeTablesPath`, and `sqlEndpointProperties` (the auto-provisioned SQL analytics endpoint's id, connection string, and provisioning status).

Optional parameters: `recursive` (true by default) includes items in nested folders as well as the workspace root; `rootFolderId` narrows the listing to a specific folder instead of the whole workspace; `continuationToken` retrieves the next page of results. This call makes no changes to tenant state.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request. The caller must hold at least the *viewer* workspace role for that workspace. Required delegated scopes are `Workspace.Read.All` or `Workspace.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

The MirroredCatalog item type is currently in Preview. The API supports pagination via `continuationToken`. A 429 response includes a `Retry-After` header. The documented common error is `InvalidItemType`.
