---
plane: OneLake
spotultra_id: "7"
operation_id: OneLakeStorage_HeadContainerAcl
capability: onelake/storage-blob/get-container-acl-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: use-cases
---

# OneLake 7 — OneLakeStorage_HeadContainerAcl

## 1. Recognising a retired operation

Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
