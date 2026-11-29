---
plane: OneLake
spotultra_id: "7"
operation_id: OneLakeStorage_HeadContainerAcl
capability: onelake/storage-blob/get-container-acl-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 7 — OneLakeStorage_HeadContainerAcl

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-head-46bceca16b26.json` — the operation located by `"x-spotultra-spotultra-id": "7"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|HEAD|/{workspaceGUID}|comp=acl&restype=container|`

## Authority

No exact method/discriminator node exists in the pinned generated Storage file for this operation. It is constructed from the donor `Container_GetAccessPolicy` (GET), with the named Learn authority (`https://learn.microsoft.com/en-us/rest/api/storageservices/get-container-acl`) controlling this operation's method-specific request members and every declared 2xx response header. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, operationId `OneLakeStorage_HeadContainerAcl`. Corpus-assigned operation ID `OneLakeStorage_HeadContainerAcl`; this local ID disambiguates the constructed node and is not a claim that Microsoft published it. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Read-only inspection only; workspace permission changes remain Fabric administration operations.

## Application-owned decisions

- Durable allocation `onelake/7`.
- Slug `storage-blob-get-container-acl-head`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
