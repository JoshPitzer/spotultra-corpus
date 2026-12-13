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

Aborts a pending asynchronous copy operation and leaves a destination blob with zero length and full metadata. On OneLake a copy started by onelake/18 from a OneLake source finishes within that request, so there is no pending copy to abort and this call answers `409` `NoPendingCopyOperation`.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- OneLake completes onelake/18 (`Blob_StartCopyFromUrl`) within the request: its answer already carries `x-ms-copy-status` `success`. Aborting that copy afterwards answers `409` `NoPendingCopyOperation`; the call is routed and validated, not rejected as unsupported.
- A copy that stays pending, for example from a slow source outside OneLake, was not produced in testing, so an abort that succeeds on OneLake has not been observed.
- Before calling it, read the destination with onelake/44: only an `x-ms-copy-status` of `pending` for the same `x-ms-copy-id` leaves anything to abort.
