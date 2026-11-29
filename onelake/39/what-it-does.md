---
plane: OneLake
spotultra_id: "39"
operation_id: Blob_CreateSnapshot
capability: onelake/storage-blob/snapshot-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 39 — Blob_CreateSnapshot

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Creates a read-only snapshot of the specified blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- x-ms-encryption-key, x-ms-encryption-key-sha256, x-ms-encryption-algorithm, and x-ms-encryption-scope are optional on this operation; the first three are ignored per onelake-api-parity.html's 'Set encryption scope' restriction.
