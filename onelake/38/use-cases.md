---
plane: OneLake
spotultra_id: "38"
operation_id: AppendBlob_Seal
capability: onelake/storage-blob/seal-append-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: use-cases
---

# OneLake 38 — AppendBlob_Seal

## 1. Recognising a retired operation

Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
