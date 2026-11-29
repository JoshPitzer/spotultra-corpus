---
plane: OneLake
spotultra_id: "47"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/path-get-properties-get-status-action-getstatus
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 47 — Path_GetProperties

## Operation

HEAD `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Get Properties returns all system and user defined properties for a path.  Get Status returns all system defined properties for a path.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Operation is usable only on file/blob paths inside a Fabric data item and remains subject to OneLake item/folder authorization and managed-folder mutation limits.
