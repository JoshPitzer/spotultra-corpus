---
plane: OneLake
spotultra_id: "58"
operation_id: Path_SetExpiry
capability: onelake/storage-dfs/set-expiry
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 58 — Path_SetExpiry

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Sets the time a blob will expire and be deleted.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
