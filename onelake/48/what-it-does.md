---
plane: OneLake
spotultra_id: "48"
operation_id: FileSystem_GetProperties
capability: onelake/storage-dfs/filesystem-get-properties
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 48 — FileSystem_GetProperties

## Operation

HEAD `/{workspaceGUID}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

All system and user-defined filesystem properties are specified in the response headers.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
