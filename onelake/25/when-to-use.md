---
plane: OneLake
spotultra_id: "25"
operation_id: Blob_SetImmutabilityPolicy
capability: onelake/storage-blob/set-blob-immutability-policy
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 25 — Blob_SetImmutabilityPolicy

## Use this when

- Never. Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
