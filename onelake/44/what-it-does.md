---
plane: OneLake
spotultra_id: "44"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/get-properties
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: what-it-does
---
# OneLake 44 — Path_GetProperties

## Operation

HEAD `/{workspaceGUID}/{itemGUID}/{itemRelativePath}` — OneLake plane, `api.onelake.fabric.microsoft.com`.

## What it does

Get Properties returns system and user-defined properties for a path. For user metadata, check both `x-ms-properties` and `x-ms-meta-*`. The DFS header contains comma-separated names with Base64-encoded values. The Blob header collection maps each full header name to its text value. Get Status returns only system properties.

It is also the read that follows a pending copy started by OneLake 18 (`Blob_StartCopyFromUrl`), on the copy's destination path: its `x-ms-copy-id` must be the id that copy returned before its `x-ms-copy-status` counts (`pending`, `success`, `failed` or `aborted`); a missing or different id means the copy can no longer be followed.

## Who can call it and at what scope

The request is scoped to the named Fabric workspace and item (or, for the Table subset, workspace/item and schema or namespace). Execution identity is `either`: both user and application (service principal or managed identity) identities are supported, per the pinned OneLake Authorization documentation.

## Limitations

- onelake-api-parity.html 'Response header differences': 'x-ms-owner' and 'x-ms-group' always return '$superuser'; 'x-ms-permissions' always returns '---------'; 'x-ms-acl' returns the Fabric permissions for the calling user converted to a POSIX ACL string ('rwx'). This is a current, explicit, operation-relevant behavioral rewrite: GetProperties on ADLS Gen2 is the canonical operation whose response carries these exact permission headers, so the response content this operation returns over OneLake diverges from plain Azure Storage even though the call itself succeeds identically.
- onelake-api-parity.html 'Unsupported request headers and parameters' / 'Set encryption scope': x-ms-encryption-key, x-ms-encryption-key-sha256 (aliased), and x-ms-encryption-algorithm are accepted, ignored, and returned via the new 'x-ms-rejected-headers' response header per the page's general ignored-header mechanism ('OneLake accepts almost all of the same headers as Storage, ignoring only some headers that relate to unpermitted actions on OneLake... OneLake ignores the banned headers, returns them in a new x-ms-rejected-headers response header, and permits the rest of the call'). The call succeeds; a caller cannot rely on these headers over OneLake the way it would against plain Azure Storage.
- The response can carry immutability-policy headers (x-ms-immutability-policy-until-date, x-ms-immutability-policy-mode) per onelake-diagnostics-overview.html -- retained from the original Blob-side ledger as a weaker, cross-check-only citation; it does not independently drive the classification here.
