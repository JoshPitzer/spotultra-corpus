---
plane: OneLake
spotultra_id: "26"
operation_id: PageBlob_CopyIncremental
capability: onelake/storage-blob/incremental-copy-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 26 — PageBlob_CopyIncremental

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Copies a snapshot of the source page blob to a destination page blob.  The snapshot is copied such that only the differential changes between the previously copied snapshot are transferred to the destination.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
