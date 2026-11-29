---
plane: Fabric
spotultra_id: "343"
operation_id: Items_ListItems
capability: fabric-items/item/list
method: GET
path: /v1/workspaces/{workspaceId}/items
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 343 — Items_ListItems

## Operation

GET `/v1/workspaces/{workspaceId}/items` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the items that exist in a specified Fabric workspace — Lakehouses, Notebooks, semantic models, reports, and every other supported item type living in that workspace. It supports pagination, so a workspace with many items is retrieved in successive pages rather than one unbounded response.

The results can be narrowed with optional filters: by item `type`, by a specific `rootFolderId` (defaulting to the workspace root), and by whether to include items nested in subfolders (`recursive`, default true) or only the direct contents of the target folder. A caller can also ask for each item's default identity to be included in the response.

## What it returns or changes

Each returned item carries its id, display name, description, type, workspace ID, folder ID, any applied tags, and — when requested via the `include=DefaultIdentity` option — the item's default identity (a user, service principal, managed identity, group, or entire-tenant principal). A sensitivity label is included when one is applied. When more results remain, the response carries a `continuationToken` and `continuationUri` for retrieving the next page.

## Who can call it and at what scope

Results are scoped to the single workspace named in the request — the caller sees only the items of that workspace, not a tenant-wide inventory. The caller must hold at least the *viewer* workspace role for that workspace. The required delegated scope is `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principals or managed identities are supported.

## Limitations

The service enforces a rate limit; a `429` response carries a `Retry-After` header indicating how long to wait before retrying. No other limitations are stated in the spec or documentation.
