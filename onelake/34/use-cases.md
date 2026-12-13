---
plane: OneLake
spotultra_id: "34"
operation_id: PageBlob_UploadPagesFromUrl
capability: onelake/storage-blob/put-page-from-url
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---

# OneLake 34 — PageBlob_UploadPagesFromUrl

## 1. Recognising a retired operation

Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
