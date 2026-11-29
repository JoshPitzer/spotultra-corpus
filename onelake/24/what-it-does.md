---
plane: OneLake
spotultra_id: "24"
operation_id: Blob_AbortCopyFromUrl
capability: onelake/storage-blob/abort-copy-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 24 — Blob_AbortCopyFromUrl

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Aborts a pending asynchronous copy operation and leaves a destination blob with zero length and full metadata.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
