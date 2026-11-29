---
plane: OneLake
spotultra_id: "17"
operation_id: Blob_CopyFromUrl
capability: onelake/storage-blob/copy-blob-from-url-synchronous
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 17 — Blob_CopyFromUrl

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Synchronously copies a blob from a source URL to the destination blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- x-ms-access-tier and x-ms-encryption-scope are optional; the former is explicitly listed as an ignored header per onelake-api-parity.html's 'Set access tier' restriction.
- The copy source must be reachable by the OneLake service under the Storage-audience token model documented in onelake-access-api.html; an execution prerequisite, not an identity restriction.
