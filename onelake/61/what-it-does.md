---
plane: OneLake
spotultra_id: "61"
operation_id: Path_Create
capability: onelake/storage-dfs/path-create-create-file-resource-file
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 61 — Path_Create

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Create or rename a file or directory.  By default, the destination is overwritten and if the destination already exists and has a lease the lease is broken.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Cannot create a path exactly at the Fabric-managed-folder-root level or at the workspace/item root (onelake-api-parity.html: the top-level item folder and its first-level managed folders, e.g. /MyLakehouse.lakehouse/Files, are protected from creation/deletion/rename via ADLS/Blob APIs; 'OneLake doesn't support creating, updating, or deleting workspaces or items through the ADLS APIs'). Creating a file within/beneath a managed folder or inside a user-created folder is fully allowed.
