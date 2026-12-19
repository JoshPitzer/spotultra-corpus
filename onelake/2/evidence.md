---
plane: OneLake
spotultra_id: "2"
operation_id: BlockBlob_GetBlockList
capability: onelake/storage-blob/get-block-list
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 2 — BlockBlob_GetBlockList

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-get-36865275d6dd.json` — the operation located by `"x-spotultra-spotultra-id": "2"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|GET|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|blocklisttype={}&comp=blocklist|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `BlockBlob_GetBlockList`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Application-owned decisions

- Durable allocation `onelake/2`.
- Slug `storage-blob-get-block-list`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## HTTP transport

The BlockList response uses Block elements inside CommittedBlocks and UncommittedBlocks. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/storageservices/get-block-list).
