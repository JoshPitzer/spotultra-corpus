---
plane: OneLake
spotultra_id: "15"
operation_id: BlockBlob_Upload
capability: onelake/storage-blob/put-blob-block-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: what-it-does
---
# OneLake 15 — BlockBlob_Upload

## Operation

PUT `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Uploads a complete block blob, replacing any existing content and metadata at that path. For a staged DFS upload, create a new file with onelake/61. A file created or modified through this Blob operation is incompatible with DFS append (onelake/49) and flush (onelake/50).

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- x-ms-encryption-key, x-ms-encryption-key-sha256, and x-ms-encryption-algorithm headers, when supplied on this operation, are ignored by OneLake -- the request succeeds without applying customer-provided-key encryption semantics, and the ignored header name is surfaced back via the response header x-ms-rejected-headers rather than being rejected outright (https://learn.microsoft.com/en-us/fabric/onelake/onelake-api-parity, sha256 69286f2e2c9962a599377b740e2463efb9d1fca84fe678e70794961ba69d1809).
- x-ms-access-tier is ignored by OneLake when supplied -- the request succeeds without applying an access-tier change (https://learn.microsoft.com/en-us/fabric/onelake/onelake-api-parity, sha256 69286f2e2c9962a599377b740e2463efb9d1fca84fe678e70794961ba69d1809).
- Callable against blob content addressed beneath a Fabric-managed folder's non-top-level subtree (e.g. .../Files/..., .../Tables/...) or within a user-created folder; the Fabric-managed top-level item folder and its immediate first-level subfolders are themselves protected from creation, deletion, or rename as folder objects through ADLS/Blob APIs -- this protects the folder objects, not blob content written at a deeper path within them (https://learn.microsoft.com/en-us/fabric/onelake/onelake-api-parity, sha256 69286f2e2c9962a599377b740e2463efb9d1fca84fe678e70794961ba69d1809).
