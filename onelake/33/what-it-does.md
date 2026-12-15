---
plane: OneLake
spotultra_id: "33"
operation_id: Blob_SetMetadata
capability: onelake/storage-blob/set-blob-metadata
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 33 — Blob_SetMetadata

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Sets user-defined metadata for the specified blob.

Supply an object of metadata names and ASCII string values, for example `{"proof":"true"}`. Use bare names starting with a letter or underscore and containing only letters, digits and underscores. Names are case-insensitive. This replaces all metadata. Omit the input or send an empty object to clear all metadata.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- x-ms-encryption-key, x-ms-encryption-key-sha256, x-ms-encryption-algorithm, and x-ms-encryption-scope are optional; the first three are ignored per onelake-api-parity.html's 'Set encryption scope' restriction (x-ms-encryption-scope is not itself named in the parity page's explicit ignored-header list but is encryption-related and grouped with the ignored set in this operation's parameter surface -- recorded as an unresolved specific-name gap, not assumed either way beyond the three explicitly named headers).
