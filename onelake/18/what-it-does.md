---
plane: OneLake
spotultra_id: "18"
operation_id: Blob_StartCopyFromUrl
capability: onelake/storage-blob/copy-blob-start-copy-from-url-asynchronous
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 18 — Blob_StartCopyFromUrl

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Starts an asynchronous copy from a source URL to a destination blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- The 202 answer is not the finished copy unless its `x-ms-copy-status` is `success`. A `pending` copy is followed by OneLake 44 (`Path_GetProperties`) on the destination path: that read counts only while its `x-ms-copy-id` is the id this request returned, and then `success` means the copy finished and `failed` or `aborted` that it did not. When the read gives no copy id or another one, the outcome of this copy is not known; the copy is never sent again to find out.
- Observed on 2026-12-12: a copy whose source is another OneLake file finished within the request, so the 202 already carried `x-ms-copy-status` `success` and there was nothing to follow. A `pending` answer, and so an abort with OneLake 24, was not observed; a slow external source was not tested.
- x-ms-access-tier is optional on this operation; onelake-api-parity.html's 'Set access tier' restriction lists x-ms-access-tier as an ignored header -- the copy still succeeds but does not set a tier, since Fabric manages storage tiers, not the caller.
- The copy source itself must be reachable by the OneLake service; if the source is another OneLake path this is an intra-tenant/cross-tenant copy subject to the same Storage-audience token and Entra-only authentication documented in onelake-access-api.html / get-started-security.html -- an execution prerequisite, not an identity restriction.
