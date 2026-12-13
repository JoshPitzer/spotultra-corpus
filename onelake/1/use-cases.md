---
plane: OneLake
spotultra_id: "1"
operation_id: Blob_DeleteImmutabilityPolicy
capability: onelake/storage-blob/delete-blob-immutability-policy
method: DELETE
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---

# OneLake 1 — Blob_DeleteImmutabilityPolicy

## 1. Recognising a retired operation

Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
