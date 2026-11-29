---
plane: OneLake
spotultra_id: "8"
operation_id: OneLakeStorage_HeadContainerMetadata
capability: onelake/storage-blob/get-container-metadata-head
method: HEAD
path: /{workspaceGUID}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 8 — OneLakeStorage_HeadContainerMetadata

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-head-3cdb967a6c13.json` — the operation located by `"x-spotultra-spotultra-id": "8"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|HEAD|/{workspaceGUID}|comp=metadata&restype=container|`

## Authority

No exact method/discriminator node exists in the pinned generated Storage file for this operation. It is constructed from the donor `Container_GetProperties` (GET), with the named Learn authority (`https://learn.microsoft.com/en-us/rest/api/storageservices/get-container-metadata`) controlling this operation's method-specific request members and every declared 2xx response header. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, operationId `OneLakeStorage_HeadContainerMetadata`. Corpus-assigned operation ID `OneLakeStorage_HeadContainerMetadata`; this local ID disambiguates the constructed node and is not a claim that Microsoft published it. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Application-owned decisions

- Durable allocation `onelake/8`.
- Slug `storage-blob-get-container-metadata-head`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
