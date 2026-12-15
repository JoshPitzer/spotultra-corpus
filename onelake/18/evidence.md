---
plane: OneLake
spotultra_id: "18"
operation_id: Blob_StartCopyFromUrl
capability: onelake/storage-blob/copy-blob-start-copy-from-url-asynchronous
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 18 — Blob_StartCopyFromUrl

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-dc320133ccca.json` — the operation located by `"x-spotultra-spotultra-id": "18"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}||x-ms-copy-source={}`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `Blob_StartCopyFromUrl`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- x-ms-access-tier is optional on this operation; onelake-api-parity.html's 'Set access tier' restriction lists x-ms-access-tier as an ignored header -- the copy still succeeds but does not set a tier, since Fabric manages storage tiers, not the caller.
- The copy source itself must be reachable by the OneLake service; if the source is another OneLake path this is an intra-tenant/cross-tenant copy subject to the same Storage-audience token and Entra-only authentication documented in onelake-access-api.html / get-started-security.html -- an execution prerequisite, not an identity restriction.

## Application-owned decisions

- Durable allocation `onelake/18`.
- Slug `storage-blob-copy-blob-start-copy-from-url-asynchronous`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Service behaviour

The contract follows a `pending` copy through OneLake 44 on the same path, compares that read's `x-ms-copy-id` with the id of the 202 answer, and reads `x-ms-copy-status`: `pending` is still running, `success` is success, `failed` and `aborted` are failure. A 202 that already says `success` is complete without a read. Azure Storage documents polling the destination's properties for `x-ms-copy-status`; comparing the copy id first is this contract's own safeguard, since the destination reports its last copy. OneLake's own pages do not say whether its properties read returns the copy headers, so where they are absent the outcome stays unknown rather than completed.

## Live verification

Called on 2026-12-12 on `api.onelake.fabric.microsoft.com` in a scratch Fabric workspace, with `x-ms-version` 2026-06-06 and a source that was another file in the same lakehouse: the request answered 202 with `x-ms-copy-status` `success`, and the destination was readable at once. The request ids are kept with the audit records.

## Named metadata headers

The [Set Blob Metadata reference](https://learn.microsoft.com/en-us/rest/api/storageservices/set-blob-metadata) and [metadata naming rules](https://learn.microsoft.com/en-us/rest/api/storageservices/naming-and-referencing-containers--blobs--and-metadata) define a collection of named string headers. The Storage spec uses one x-ms-meta parameter for the collection. The transport declaration expands each name into its own x-ms-meta- header.
