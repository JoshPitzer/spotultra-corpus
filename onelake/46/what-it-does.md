---
plane: OneLake
spotultra_id: "46"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/path-get-properties-get-access-control-list-action-getaccesscontrol
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 46 — Path_GetProperties

## Operation

HEAD `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Get Properties returns all system and user defined properties for a path.  Get Status returns all system defined properties for a path.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Returned x-ms-owner and x-ms-group values are always the fixed literal '$superuser', not the actual owner. x-ms-permissions always returns '---------'. x-ms-acl returns Fabric role-based permissions converted to a POSIX ACL string, not a user-set ACL -- HNS ACL semantics are not honored by OneLake for this read (onelake-api-parity.html, response-header-differences note).
