---
plane: OneLake
spotultra_id: "58"
operation_id: Path_SetExpiry
capability: onelake/storage-dfs/set-expiry
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 58 — Path_SetExpiry

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-storage-blob-put-d137e7bfc2ac.json` — the operation located by `"x-spotultra-spotultra-id": "58"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|comp=expiry|`

## Authority

Both a storage-dfs and a storage-blob authority claim resolve to this one wire identity: storage-dfs `Path_SetExpiry` and storage-blob `Blob_SetExpiry`. The DFS claim (`Path_SetExpiry`) is the canonical source node and operationId; the Blob claim is preserved here and in disambiguation only, and no second source node is produced. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_SetExpiry`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Application-owned decisions

- Durable allocation `onelake/58`.
- Slug `storage-dfs-set-expiry`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
