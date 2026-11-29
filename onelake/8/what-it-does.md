---
plane: OneLake
spotultra_id: "8"
operation_id: OneLakeStorage_HeadContainerMetadata
capability: onelake/storage-blob/get-container-metadata-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 8 — OneLakeStorage_HeadContainerMetadata

## Operation

HEAD `/{workspaceGUID}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Returns all user-defined metadata and system properties for the specified container.  The data returned does not include the container's list of blobs.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

No restriction beyond Microsoft's published OneLake API parity and access documentation applies to this operation.
