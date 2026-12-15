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

Creates a DFS file for a staged upload. Choose an unused path because creation can overwrite an existing file and break its lease. Use onelake/49 to append, onelake/50 to flush and onelake/43 to verify the committed bytes. Use onelake/57 for a rename.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Cannot create a path exactly at the Fabric-managed-folder-root level or at the workspace/item root (onelake-api-parity.html: the top-level item folder and its first-level managed folders, e.g. /MyLakehouse.lakehouse/Files, are protected from creation/deletion/rename via ADLS/Blob APIs; 'OneLake doesn't support creating, updating, or deleting workspaces or items through the ADLS APIs'). Creating a file within/beneath a managed folder or inside a user-created folder is fully allowed.
