---
plane: OneLake
spotultra_id: "59"
operation_id: Path_Undelete
capability: onelake/storage-dfs/undelete
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 59 — Path_Undelete

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-storage-blob-put-8d8451421438.json` — the operation located by `"x-spotultra-spotultra-id": "59"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|comp=undelete|`

## Authority

Both a storage-dfs and a storage-blob authority claim resolve to this one wire identity: storage-dfs `Path_Undelete` and storage-blob `Blob_Undelete`. The DFS claim (`Path_Undelete`) is the canonical source node and operationId; the Blob claim is preserved here and in disambiguation only, and no second source node is produced. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_Undelete`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Application-owned decisions

- Durable allocation `onelake/59`.
- Slug `storage-dfs-undelete`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Restore selector

The [Azure SDK restore implementation](https://github.com/Azure/azure-sdk-for-net/blob/main/sdk/storage/Azure.Storage.Files.DataLake/src/DataLakeFileSystemClient.cs) places the deletion selector alone in the header. On 2026-12-15 OneLake returned 400 InvalidHeaderValue for the full path followed by the selector. The selector alone and omission of the header each returned 200 on separate disposable files. Both restored contents matched their original SHA-256 digests.

A second live check on 2026-12-15 restored the same disposable file after two separate deletes. The first restore used the matching deletion ID and the second omitted the header. Both downloads matched the original bytes. The client rejected a path-prefixed selector before dispatch.
