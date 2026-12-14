---
plane: OneLake
spotultra_id: "49"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-append-data-action-append
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 49 — Path_Update

## Operation

PATCH `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Stages binary data at the requested file position. The empty 202 response acknowledges acceptance. Use onelake/50 to flush contiguous staged bytes before reading committed contents.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Operation is usable only on file/blob paths inside a Fabric data item and remains subject to OneLake item/folder authorization and managed-folder mutation limits.
