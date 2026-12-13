---
plane: OneLake
spotultra_id: "5"
operation_id: Blob_GetTags
capability: onelake/storage-blob/get-blob-tags
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 5 — Blob_GetTags

## 1. Recognising a retired operation

Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
