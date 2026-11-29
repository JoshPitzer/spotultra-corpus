---
plane: OneLake
spotultra_id: "3"
operation_id: OneLakeStorage_GetBlobMetadata
capability: onelake/storage-blob/get-blob-metadata-get
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 3 — OneLakeStorage_GetBlobMetadata

## Operation

GET `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Returns all user-defined metadata, standard HTTP properties, and system properties for the specified blob.  It does not return the content of the blob.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- Path must resolve beneath a Fabric data item and obey OneLake item/folder authorization.
