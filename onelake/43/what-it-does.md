---
plane: OneLake
spotultra_id: "43"
operation_id: Path_Read
capability: onelake/storage-dfs/read-download
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 43 — Path_Read

## Operation

GET `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Read the contents of a file.  For read operations, range requests are supported.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- onelake-api-parity.html 'Unsupported request headers and parameters' / 'Set encryption scope': x-ms-encryption-key and x-ms-encryption-algorithm are accepted, ignored, and returned via 'x-ms-rejected-headers' per the page's ignored-header mechanism. The read call still succeeds (per the survey's own rule that an ignored header does not by itself make the underlying operation unsupported), but a caller cannot use customer-managed-key headers to read CMK-encrypted content over OneLake the way it would against plain Azure Storage -- a documented divergence in operation behavior, not merely an unused optional parameter.
