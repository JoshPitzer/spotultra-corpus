---
plane: OneLake
spotultra_id: "35"
operation_id: PageBlob_ClearPages
capability: onelake/storage-blob/put-page-clear
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: when-to-use
---

# OneLake 35 — PageBlob_ClearPages

## Use this when

- Never. Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
