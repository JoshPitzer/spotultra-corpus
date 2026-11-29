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

- **Central restriction:** this operation's ONLY required, identity-bearing header is `x-ms-access-tier` (required=true; enum of tier names). onelake-api-parity.html explicitly lists this exact header as ignored ('Set access tier / Request headers: x-ms-access-tier (Header ignored)') -- 'Fabric manages other options such as access tiers.' Per this survey's own rule (SUBAGENT EXECUTION 2e / OPERATION IDENTITY AND NORMALIZATION: ignored headers do not make the underlying operation unsupported), the call itself remains callable (the request succeeds; per Azure Storage's normal contract this would return 200/202) but its entire stated purpose -- changing the access tier -- has no effect on OneLake, since Fabric manages tiers, not the caller. Classified supported_with_onelake_restrictions rather than unsupported_on_onelake because the parity page nowhere states the request is REJECTED (unlike action=setAccessControl); it explicitly places x-ms-access-tier in the 'ignored, request still succeeds' category, not the 'rejected' category.

## Application-owned decisions

- Durable allocation `onelake/41`.
- Slug `storage-blob-set-blob-tier`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
