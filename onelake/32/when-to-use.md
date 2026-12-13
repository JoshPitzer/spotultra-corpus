---
plane: OneLake
spotultra_id: "32"
operation_id: Blob_SetLegalHold
capability: onelake/storage-blob/set-blob-legal-hold
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 32 — Blob_SetLegalHold

## Use this when

- Never. Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
