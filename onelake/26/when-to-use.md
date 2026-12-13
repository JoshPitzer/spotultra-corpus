---
plane: OneLake
spotultra_id: "26"
operation_id: PageBlob_CopyIncremental
capability: onelake/storage-blob/incremental-copy-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 26 — PageBlob_CopyIncremental

## Use this when

- Never. Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
