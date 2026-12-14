---
plane: OneLake
spotultra_id: "43"
operation_id: Path_Read
capability: onelake/storage-dfs/read-download
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 43 — Path_Read

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-storage-blob-get-cd7ab89f93a3.json` — the operation located by `"x-spotultra-spotultra-id": "43"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|GET|/{workspaceGUID}/{itemGUID}/{itemRelativePath}||`

## Authority

Both a storage-dfs and a storage-blob authority claim resolve to this one wire identity: storage-dfs `Path_Read` and storage-blob `Blob_Download`. The DFS claim (`Path_Read`) is the canonical source node and operationId; the Blob claim is preserved here and in disambiguation only, and no second source node is produced. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_Read`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- onelake-api-parity.html 'Unsupported request headers and parameters' / 'Set encryption scope': x-ms-encryption-key and x-ms-encryption-algorithm are accepted, ignored, and returned via 'x-ms-rejected-headers' per the page's ignored-header mechanism. The read call still succeeds (per the survey's own rule that an ignored header does not by itself make the underlying operation unsupported), but a caller cannot use customer-managed-key headers to read CMK-encrypted content over OneLake the way it would against plain Azure Storage -- a documented divergence in operation behavior, not merely an unused optional parameter.

## Application-owned decisions

- Durable allocation `onelake/43`.
- Slug `storage-dfs-read-download`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
- Response carries `private_artifact_output` (maximum_bytes 1073741824, allowed media type `application/octet-stream`); this is an application ceiling, not a Microsoft maximum.

## Live action validation

A fresh range read returned 206 and one byte; the same synthetic file without Range returned 200 and its complete contents. Both success statuses use the binary response shape.
