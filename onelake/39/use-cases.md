---
plane: OneLake
spotultra_id: "39"
operation_id: Blob_CreateSnapshot
capability: onelake/storage-blob/snapshot-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---

# OneLake 39 — Blob_CreateSnapshot

## 1. Recognising a retired operation

Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
