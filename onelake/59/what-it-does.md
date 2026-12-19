---
plane: OneLake
spotultra_id: "59"
operation_id: Path_Undelete
capability: onelake/storage-dfs/undelete
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 59 — Path_Undelete

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Undelete a path that was previously soft deleted.

Omit this header for the default restore. To select a deletion, send `?deletionid=<id>` using the exact `x-ms-deletion-id` from the matching onelake/42 response. Keep the path in the path parameters. Never prepend it to this header.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
