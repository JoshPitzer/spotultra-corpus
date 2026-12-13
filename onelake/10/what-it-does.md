---
plane: OneLake
spotultra_id: "10"
operation_id: OneLakeStorage_HeadAccountInformation
capability: onelake/storage-blob/get-account-information-head
method: HEAD
path: /
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---

# OneLake 10 — OneLakeStorage_HeadAccountInformation

## Operation

HEAD `/` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Retired: OneLake rejects this operation, although Azure Storage still publishes it, and no operation replaces it. OneLake offers no operation that does this; the behaviour is not available on OneLake.

## What it returns or changes

Nothing to rely on. The contract is kept as the record of the operation as Microsoft last published it, not as the description of a call that still works.

## Who can call it and at what scope

No one should call it: it is retired.

## Limitations

Retired. `evidence.md` says what Microsoft removed and where the operation was last published.
