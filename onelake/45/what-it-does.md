---
plane: OneLake
spotultra_id: "45"
operation_id: OneLakeStorage_CheckAccess
capability: onelake/storage-dfs/path-get-properties-check-access
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 45 — OneLakeStorage_CheckAccess

## Operation

HEAD `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Get Properties returns all system and user defined properties for a path.  Get Status returns all system defined properties for a path.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Requires hierarchical namespace semantics and an fsAction value matching [rwx-]{3}; path must be inside a Fabric data item.
