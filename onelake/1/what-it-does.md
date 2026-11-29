---
plane: OneLake
spotultra_id: "1"
operation_id: Blob_DeleteImmutabilityPolicy
capability: onelake/storage-blob/delete-blob-immutability-policy
method: DELETE
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 1 — Blob_DeleteImmutabilityPolicy

## Operation

DELETE `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Deletes the immutability policy on the specified blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Fabric workspace control-plane operations are not substitutes for this blob-level wire operation.
