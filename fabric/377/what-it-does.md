---
plane: Fabric
spotultra_id: "377"
operation_id: OneLakeShortcuts_ListShortcuts
capability: onelake/shortcuts/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/shortcuts
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 377 — OneLakeShortcuts_ListShortcuts

## Operation

GET `/v1/workspaces/{workspaceId}/items/{itemId}/shortcuts` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns every OneLake shortcut that exists inside one specific Fabric item — identified by workspace ID and item ID — including shortcuts nested in subfolders, exhaustively. A shortcut is a reference OneLake keeps inside the item that points at data stored somewhere else, either another location in OneLake or an external system, without copying the underlying data.

The listing walks the item's full folder tree rather than stopping at the top level, so a shortcut buried several subfolders deep inside the item is still returned. An optional `parentPath` parameter narrows the listing to shortcuts found under a given starting path within the item, instead of the whole item.

For each shortcut, the response gives its name, the path inside the item where it sits, and its target: the storage location it points to, which can be ADLS Gen2, Amazon S3, Azure Blob Storage, Dataverse, an external data share, Google Cloud Storage, OneDrive/SharePoint, OneLake, or S3-compatible storage. It also flags whether a shortcut applies a transform.

## What it returns or changes

The response is a `Shortcuts` object whose `value` array holds one entry per shortcut, each carrying `name`, `path`, `target` (naming exactly one destination type and, where visible to the caller, its connection details), and `isShortcutTransform`. Because the list can be large, the response also carries `continuationToken` and `continuationUri` for retrieving further pages; both fields disappear once there are no more records. The optional `continuationToken` query parameter is supplied on a follow-up call to fetch the next page, and `parentPath` restricts which part of the item's tree is scanned. This is a read-only operation — it changes nothing in the tenant.

## Who can call it and at what scope

Results are scoped to the single Fabric item named by `workspaceId` and `itemId` — not tenant-wide. The caller needs the delegated scope `OneLake.Read.All` or `OneLake.ReadWrite.All`. Both user identities and service principal/managed identities are supported.

## Limitations

The listing is paginated via `continuationToken`/`continuationUri`. A 429 response signals the service rate limit was exceeded and includes a `Retry-After` header. Documented shortcut-related ceilings for the item itself: up to 100,000 shortcuts per Fabric item, up to 10 shortcuts per single OneLake path, and a maximum of 5 direct shortcut-to-shortcut links.
