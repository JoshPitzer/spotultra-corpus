---
plane: OneLake
spotultra_id: "41"
operation_id: Blob_SetTier
capability: onelake/storage-blob/set-blob-tier
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 41 — Blob_SetTier

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-b6e63d2f95e1.json` — the operation located by `"x-spotultra-spotultra-id": "41"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|comp=tier|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `Blob_SetTier`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- **Tiers:** OneLake applies `Hot`, `Cool` and `Cold` at once and rejects `Archive` (see Live verification). The spec copy keeps only those three values for `x-ms-access-tier`, and drops the `202` answer and `x-ms-rehydrate-priority`, since no tier change is ever pending.
- **Parity page:** onelake-api-parity.html lists this header as ignored ('Set access tier / Request headers: x-ms-access-tier (Header ignored)') and says 'Fabric manages other options such as access tiers.' The live calls contradict this for this operation: OneLake changed the tier, reported it on read back, and did not name the header in `x-ms-rejected-headers`. The corpus follows the observed behaviour and records the page's statement here; the page may describe other operations that carry the header.

## Application-owned decisions

- Durable allocation `onelake/41`.
- Slug `storage-blob-set-blob-tier`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Live verification

Called on 2026-12-12 in a scratch Fabric workspace, with a user token for the Storage audience and `x-ms-version` `2026-06-06`, on `api.onelake.fabric.microsoft.com`, against a test file in a lakehouse's `Files` folder:

- `x-ms-access-tier: Cool` answered `200` with no `x-ms-rejected-headers`. A HEAD of the file with onelake/44 straight afterwards reported `x-ms-access-tier` `Cool` and an access-tier change time. `Hot` set the file back the same way.
- In a follow-up on the same day, `Cold` was likewise accepted with `200` and read back, and `Archive` answered `400` `BlobAccessTierNotSupported`.

The request ids of the first set of calls are kept with the audit records outside this repository; the follow-up recorded no request ids. The corpus holds no GUIDs.
