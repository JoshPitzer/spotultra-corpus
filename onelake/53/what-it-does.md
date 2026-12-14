---
plane: OneLake
spotultra_id: "53"
operation_id: Path_Lease
capability: onelake/storage-dfs/path-lease-break
method: POST
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 53 — Path_Lease

## Operation

POST `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Create and manage a lease to restrict write and delete access to the path.  This operation supports conditional HTTP requests.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- No OneLake-specific restriction identified for Lease beyond the general file/blob-level write permission (contrast Create/Delete/Update, which are explicitly restricted from the Fabric-managed-folder-root and workspace/item-root level by the parity page's managed-folder prose); absence of a stated restriction is not itself positive proof no restriction exists.

- A 202 response acknowledges the break request. Reconcile the target lease through onelake/44; acceptance alone does not prove that the lease is already broken.
