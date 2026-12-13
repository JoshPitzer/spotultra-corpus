---
plane: OneLake
spotultra_id: "24"
operation_id: Blob_AbortCopyFromUrl
capability: onelake/storage-blob/abort-copy-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 24 — Blob_AbortCopyFromUrl

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-bd7cfcaf16ce.json` — the operation located by `"x-spotultra-spotultra-id": "24"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|comp=copy&copyid={}|x-ms-copy-action=abort`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `Blob_AbortCopyFromUrl`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Application-owned decisions

- Durable allocation `onelake/24`.
- Slug `storage-blob-abort-copy-blob`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Live verification

Called on 2026-12-12 in a scratch Fabric workspace, with a user token for the Storage audience and `x-ms-version` `2026-06-06`, on `api.onelake.fabric.microsoft.com`:

- onelake/18 copied one OneLake file to another path in the same item. Its `202` answer already carried `x-ms-copy-status` `success`, and the destination could be read at once.
- This operation, sent with that copy's `copyid`, answered `409` with `x-ms-error-code` `NoPendingCopyOperation`.
- No pending copy could be produced: it would need a slow source outside OneLake, which the test did not use. An abort that succeeds therefore remains untested.

The request ids are kept with the audit records outside this repository; the corpus holds no GUIDs.
