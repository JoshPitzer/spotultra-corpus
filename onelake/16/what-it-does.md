---
plane: OneLake
spotultra_id: "16"
operation_id: OneLakeStorage_CreatePageBlob
capability: onelake/storage-blob/put-blob-create-page-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 16 — OneLakeStorage_CreatePageBlob

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Creates a new append blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Restricted to a user-created file within a Fabric-managed folder, or within a folder the caller has itself created; not usable to create/rename/replace the managed folder structure itself (onelake-api-parity.html, 'Managed OneLake folders').
- x-ms-access-tier is one of the parity page's explicitly ignored headers generally; expected (not independently confirmed by name for this specific blob-type branch) to be ignored rather than rejected on OneLake, consistent with the general ignored-header/'x-ms-rejected-headers' behavior.
- x-ms-owner, x-ms-group, x-ms-permissions, x-ms-acls, and the encryption-key headers are ignored under the same general parity-page rule; not page-blob-specific.
