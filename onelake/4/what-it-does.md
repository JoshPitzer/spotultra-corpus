---
plane: OneLake
spotultra_id: "4"
operation_id: PageBlob_GetPageRanges
capability: onelake/storage-blob/get-page-ranges-get-page-ranges-diff
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 4 — PageBlob_GetPageRanges

## Operation

GET `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Returns the list of valid page ranges for the specified page blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
