---
plane: OneLake
spotultra_id: "16"
operation_id: OneLakeStorage_CreatePageBlob
capability: onelake/storage-blob/put-blob-create-page-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 16 — OneLakeStorage_CreatePageBlob

## Use this when

- Never. Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
