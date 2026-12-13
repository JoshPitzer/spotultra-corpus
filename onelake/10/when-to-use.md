---
plane: OneLake
spotultra_id: "10"
operation_id: OneLakeStorage_HeadAccountInformation
capability: onelake/storage-blob/get-account-information-head
method: HEAD
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: when-to-use
---

# OneLake 10 — OneLakeStorage_HeadAccountInformation

## Use this when

- Never. Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.
