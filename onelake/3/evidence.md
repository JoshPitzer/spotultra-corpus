---
plane: OneLake
spotultra_id: "3"
operation_id: OneLakeStorage_GetBlobMetadata
capability: onelake/storage-blob/get-blob-metadata-get
method: GET
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 3 — OneLakeStorage_GetBlobMetadata

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-get-c716383429c9.json` — the operation located by `"x-spotultra-spotultra-id": "3"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|GET|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|comp=metadata|`

## Authority

No exact method/discriminator node exists in the pinned generated Storage file for this operation. It is constructed from the donor `Blob_GetProperties` (HEAD), with the named Learn authority (`https://learn.microsoft.com/en-us/rest/api/storageservices/get-blob-metadata`) controlling this operation's method-specific request members and every declared 2xx response header. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, operationId `OneLakeStorage_GetBlobMetadata`. Corpus-assigned operation ID `OneLakeStorage_GetBlobMetadata`; this local ID disambiguates the constructed node and is not a claim that Microsoft published it. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Path must resolve beneath a Fabric data item and obey OneLake item/folder authorization.

## Application-owned decisions

- Durable allocation `onelake/3`.
- Slug `storage-blob-get-blob-metadata-get`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
