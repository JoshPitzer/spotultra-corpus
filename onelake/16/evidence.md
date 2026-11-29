---
plane: OneLake
spotultra_id: "16"
operation_id: OneLakeStorage_CreatePageBlob
capability: onelake/storage-blob/put-blob-create-page-blob
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 16 — OneLakeStorage_CreatePageBlob

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-185d151c127f.json` — the operation located by `"x-spotultra-spotultra-id": "16"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}||x-ms-blob-type=PageBlob`

## Authority

No exact method/discriminator node exists in the pinned generated Storage file for this operation. It is constructed from the donor `AppendBlob_Create` (PUT), with the named Learn authority (`https://learn.microsoft.com/en-us/rest/api/storageservices/put-blob`) controlling this operation's method-specific request members and every declared 2xx response header. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, operationId `OneLakeStorage_CreatePageBlob`. Corpus-assigned operation ID `OneLakeStorage_CreatePageBlob`; this local ID disambiguates the constructed node and is not a claim that Microsoft published it. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Restricted to a user-created file within a Fabric-managed folder, or within a folder the caller has itself created; not usable to create/rename/replace the managed folder structure itself (onelake-api-parity.html, 'Managed OneLake folders').
- x-ms-access-tier is one of the parity page's explicitly ignored headers generally; expected (not independently confirmed by name for this specific blob-type branch) to be ignored rather than rejected on OneLake, consistent with the general ignored-header/'x-ms-rejected-headers' behavior.
- x-ms-owner, x-ms-group, x-ms-permissions, x-ms-acls, and the encryption-key headers are ignored under the same general parity-page rule; not page-blob-specific.

## Application-owned decisions

- Durable allocation `onelake/16`.
- Slug `storage-blob-put-blob-create-page-blob`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
