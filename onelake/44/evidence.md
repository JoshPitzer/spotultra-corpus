---
plane: OneLake
spotultra_id: "44"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/get-properties
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 44 — Path_GetProperties

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-storage-blob-head-def1393d18c0.json` — the operation located by `"x-spotultra-spotultra-id": "44"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|HEAD|/{workspaceGUID}/{itemGUID}/{itemRelativePath}||`

## Authority

Both a storage-dfs and a storage-blob authority claim resolve to this one wire identity: storage-dfs `Path_GetProperties` and storage-blob `Blob_GetProperties`. The DFS claim (`Path_GetProperties`) is the canonical source node and operationId; the Blob claim is preserved here and in disambiguation only, and no second source node is produced. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_GetProperties`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- onelake-api-parity.html 'Response header differences': 'x-ms-owner' and 'x-ms-group' always return '$superuser'; 'x-ms-permissions' always returns '---------'; 'x-ms-acl' returns the Fabric permissions for the calling user converted to a POSIX ACL string ('rwx'). This is a current, explicit, operation-relevant behavioral rewrite: GetProperties on ADLS Gen2 is the canonical operation whose response carries these exact permission headers, so the response content this operation returns over OneLake diverges from plain Azure Storage even though the call itself succeeds identically.
- onelake-api-parity.html 'Unsupported request headers and parameters' / 'Set encryption scope': x-ms-encryption-key, x-ms-encryption-key-sha256 (aliased), and x-ms-encryption-algorithm are accepted, ignored, and returned via the new 'x-ms-rejected-headers' response header per the page's general ignored-header mechanism ('OneLake accepts almost all of the same headers as Storage, ignoring only some headers that relate to unpermitted actions on OneLake... OneLake ignores the banned headers, returns them in a new x-ms-rejected-headers response header, and permits the rest of the call'). The call succeeds; a caller cannot rely on these headers over OneLake the way it would against plain Azure Storage.
- The response can carry immutability-policy headers (x-ms-immutability-policy-until-date, x-ms-immutability-policy-mode) per onelake-diagnostics-overview.html -- retained from the original Blob-side ledger as a weaker, cross-check-only citation; it does not independently drive the classification here.

## Application-owned decisions

- Durable allocation `onelake/44`.
- Slug `storage-dfs-get-properties`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Service behaviour

The contract declares `x-ms-copy-id` and `x-ms-copy-status` on the 200 answer, as optional headers. They come from the Blob claim on this wire identity (`Blob_GetProperties`), whose reference documents them for a path that was the destination of a copy; the DFS operation's own header list does not hold them. OneLake 18 is followed through this operation and interprets the status only when the copy id is the one it was given. OneLake's own pages do not say whether its properties read returns these headers.

For the same file and ETag, the OneLake general API and Blob endpoints returned individual `x-ms-meta-*` headers. The DFS endpoint returned the same metadata in `x-ms-properties` with Base64-encoded values. A paired response capture showed that the earlier contract omitted the individual headers during projection. The 200 response declares both forms as optional so callers can read the representation the service returns.
