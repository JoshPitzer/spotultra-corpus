---
plane: OneLake
spotultra_id: "5"
operation_id: Blob_GetTags
capability: onelake/storage-blob/get-blob-tags
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 5 — Blob_GetTags

## Operation

GET `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Gets the tags of the specified blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
