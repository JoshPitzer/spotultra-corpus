---
plane: OneLake
spotultra_id: "4"
operation_id: PageBlob_GetPageRanges
capability: onelake/storage-blob/get-page-ranges-get-page-ranges-diff
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 4 — PageBlob_GetPageRanges

## 1. Recognising a retired operation

Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
