---
plane: OneLake
spotultra_id: "37"
operation_id: Blob_SetProperties
capability: onelake/storage-blob/set-blob-properties
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 37 — Blob_SetProperties

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Sets system properties on the specified blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Optional page-blob headers select resize or sequence-number behavior but are not fixed sibling discriminators.
- Operation is callable only on blob paths inside a Fabric data item and remains subject to OneLake managed-folder and encryption-header restrictions.
