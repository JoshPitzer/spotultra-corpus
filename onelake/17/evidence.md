---
plane: OneLake
spotultra_id: "17"
operation_id: Blob_CopyFromUrl
capability: onelake/storage-blob/copy-blob-from-url-synchronous
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 17 — Blob_CopyFromUrl

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-2e364e38dea3.json` — the operation located by `"x-spotultra-spotultra-id": "17"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}||x-ms-copy-source={}&x-ms-requires-sync=true`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `Blob_CopyFromUrl`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- x-ms-access-tier and x-ms-encryption-scope are optional; the former is explicitly listed as an ignored header per onelake-api-parity.html's 'Set access tier' restriction.
- The copy source must be reachable by the OneLake service under the Storage-audience token model documented in onelake-access-api.html; an execution prerequisite, not an identity restriction.

## Application-owned decisions

- Durable allocation `onelake/17`.
- Slug `storage-blob-copy-blob-from-url-synchronous`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Named metadata headers

The [Set Blob Metadata reference](https://learn.microsoft.com/en-us/rest/api/storageservices/set-blob-metadata) and [metadata naming rules](https://learn.microsoft.com/en-us/rest/api/storageservices/naming-and-referencing-containers--blobs--and-metadata) define a collection of named string headers. The Storage spec uses one x-ms-meta parameter for the collection. The transport declaration expands each name into its own x-ms-meta- header.
