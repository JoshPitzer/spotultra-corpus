---
plane: OneLake
spotultra_id: "42"
operation_id: Path_Delete
capability: onelake/storage-dfs/delete
method: DELETE
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 42 — Path_Delete

## Operation

DELETE `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Delete the file or directory.  This operation supports conditional HTTP requests.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- A recursive delete of a large directory can return an `x-ms-continuation` token on its 200 or 202 answer. That request succeeded, but the directory is not fully deleted: the delete is sent again with the same inputs and the token as `continuation` until an answer carries no token. Each of those requests is another delete.
- onelake-api-parity.html 'Managed OneLake folders': 'OneLake also enforces a folder structure for Fabric items, protecting items and their managed subfolders from creation, deletion, or renaming through ADLS and Blob APIs.' Fabric-managed folders include the item's top-level folder (e.g. /MyLakehouse.lakehouse) and its first-level subfolders (e.g. /Files, /Tables). Deletion via this operation is blocked at the tenant/account, workspace/filesystem/container, item-root, and Fabric-managed-folder resource levels.
- onelake-api-parity.html: 'OneLake doesn't support creating, updating, or deleting workspaces or items through the ADLS APIs' -- the workspace/item lifecycle itself cannot be deleted through this operation.
- Deletion of user-created files/folders (including recursive directory delete) within/beneath managed folders IS permitted -- onelake-api-parity.html: 'You can perform CRUD operations on any folder or file created within these managed folders' -- and onelake-apis-in-action.html demonstrates DataLakeDirectoryClient.DeleteAsync on a user-created landing-zone directory, stating the ADLS API 'supports atomic directory deletion.'
