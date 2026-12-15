---
plane: OneLake
spotultra_id: "52"
operation_id: Path_Lease
capability: onelake/storage-dfs/path-lease-acquire
method: POST
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 52 — Path_Lease

## Operation

POST `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Acquires a new DFS lease on a OneLake path. Supply a new GUID in `x-ms-proposed-lease-id` and the duration in `x-ms-lease-duration`. Omit `x-ms-lease-id` and the break period. HTTP 200 and 201 both indicate successful acquisition. Retain the proposed ID and any returned lease ID for later operations on this path.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- No OneLake-specific restriction identified for Lease beyond the general file/blob-level write permission (contrast Create/Delete/Update, which are explicitly restricted from the Fabric-managed-folder-root and workspace/item-root level by the parity page's managed-folder prose); absence of a stated restriction is not itself positive proof no restriction exists.

- A finite lease lasts 15 through 60 seconds. Use `-1` for an infinite lease only when explicitly requested.
