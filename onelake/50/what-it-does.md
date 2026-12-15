---
plane: OneLake
spotultra_id: "50"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-flush-data-action-flush
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 50 — Path_Update

## Operation

PATCH `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Commits contiguous bytes staged by onelake/49 on the same DFS file. For a new upload, create it with onelake/61. A file created or modified by the Blob API (onelake/15) can return HTTP 409 InvalidFlushOperation. Send no body. After HTTP 200, use onelake/43 to verify the committed contents.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Operation is usable only on file/blob paths inside a Fabric data item and remains subject to OneLake item/folder authorization and managed-folder mutation limits.
