---
plane: OneLake
spotultra_id: "7"
operation_id: OneLakeStorage_HeadContainerAcl
capability: onelake/storage-blob/get-container-acl-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 7 — OneLakeStorage_HeadContainerAcl

## Operation

HEAD `/{workspaceGUID}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Gets the permissions for the specified container.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Read-only inspection only; workspace permission changes remain Fabric administration operations.
