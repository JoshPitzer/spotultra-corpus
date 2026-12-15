---
plane: OneLake
spotultra_id: "33"
operation_id: Blob_SetMetadata
capability: onelake/storage-blob/set-blob-metadata
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 33 — Blob_SetMetadata

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-75b64985122a.json` — the operation located by `"x-spotultra-spotultra-id": "33"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|comp=metadata|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `Blob_SetMetadata`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- x-ms-encryption-key, x-ms-encryption-key-sha256, x-ms-encryption-algorithm, and x-ms-encryption-scope are optional; the first three are ignored per onelake-api-parity.html's 'Set encryption scope' restriction (x-ms-encryption-scope is not itself named in the parity page's explicit ignored-header list but is encryption-related and grouped with the ignored set in this operation's parameter surface -- recorded as an unresolved specific-name gap, not assumed either way beyond the three explicitly named headers).

## Application-owned decisions

- Durable allocation `onelake/33`.
- Slug `storage-blob-set-blob-metadata`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Named metadata headers

The [Set Blob Metadata reference](https://learn.microsoft.com/en-us/rest/api/storageservices/set-blob-metadata) and [metadata naming rules](https://learn.microsoft.com/en-us/rest/api/storageservices/naming-and-referencing-containers--blobs--and-metadata) define a collection of named string headers. The Storage spec uses one x-ms-meta parameter for the collection. The transport declaration expands each name into its own x-ms-meta- header.

On 2026-12-15 a synthetic upload carried one named property. Set Blob Metadata replaced it with two properties. Both GET and HEAD returned the exact pairs. A second update left one property and an empty object cleared the set. The client rejected a numeric value before dispatch.
