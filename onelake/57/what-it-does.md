---
plane: OneLake
spotultra_id: "57"
operation_id: Path_Create
capability: onelake/storage-dfs/path-create-rename-x-ms-rename-source
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 57 — Path_Create

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Renames an existing file or directory using x-ms-rename-source. The default behavior can overwrite the destination and break its lease. To start a new DFS file for append and flush, use onelake/61.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- A rename of a large directory can return an `x-ms-continuation` token on its 201 answer. That request succeeded, but the rename is not finished: it is sent again with the same inputs and the token as `continuation` until an answer carries no token. Each of those requests is another write.
- Renaming the Fabric-managed-folder-root itself, or a workspace/item, is not permitted per the same managed-folder-root/workspace-item-root exclusion applied to Create/Delete. Rename of files/folders within/beneath a managed folder or inside user-created folders is allowed and directly demonstrated.
