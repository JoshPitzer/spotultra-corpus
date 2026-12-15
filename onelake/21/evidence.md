---
plane: OneLake
spotultra_id: "21"
operation_id: AppendBlob_AppendBlock
capability: onelake/storage-blob/append-block
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 21 — AppendBlob_AppendBlock

## Spec source

`tools/sources/authoring/onelake/actions/storage-blob-put-b878635aa9b0.json` — the operation located by `"x-spotultra-spotultra-id": "21"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|comp=appendblock|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/BlobStorage/stable/2026-06-06/generated_blob.json`, operationId `AppendBlob_AppendBlock`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- x-ms-encryption-key, x-ms-encryption-key-sha256, and x-ms-encryption-algorithm headers, when supplied on this operation, are ignored by OneLake -- the request succeeds without applying customer-provided-key encryption semantics, and the ignored header name is surfaced back via the response header x-ms-rejected-headers rather than being rejected outright (https://learn.microsoft.com/en-us/fabric/onelake/onelake-api-parity, sha256 69286f2e2c9962a599377b740e2463efb9d1fca84fe678e70794961ba69d1809).
- Callable against blob content addressed beneath a Fabric-managed folder's non-top-level subtree (e.g. .../Files/..., .../Tables/...) or within a user-created folder; the Fabric-managed top-level item folder and its immediate first-level subfolders are themselves protected from creation, deletion, or rename as folder objects through ADLS/Blob APIs -- this protects the folder objects, not blob content written at a deeper path within them (https://learn.microsoft.com/en-us/fabric/onelake/onelake-api-parity, sha256 69286f2e2c9962a599377b740e2463efb9d1fca84fe678e70794961ba69d1809).

## Application-owned decisions

- Durable allocation `onelake/21`.
- Slug `storage-blob-append-block`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
- The binary request root is preserved exactly as Microsoft publishes it; no inline byte limit or current runtime callability is claimed.

## HTTP transport

An append block accepts up to 100 MiB of decoded data. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/storageservices/append-block).
