---
plane: OneLake
spotultra_id: "42"
operation_id: Path_Delete
capability: onelake/storage-dfs/delete
method: DELETE
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 42 — Path_Delete

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-storage-blob-delete-0b9f7528f393.json` — the operation located by `"x-spotultra-spotultra-id": "42"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|DELETE|/{workspaceGUID}/{itemGUID}/{itemRelativePath}||`

## Authority

Both a storage-dfs and a storage-blob authority claim resolve to this one wire identity: storage-dfs `Path_Delete` and storage-blob `Blob_Delete`. The DFS claim (`Path_Delete`) is the canonical source node and operationId; the Blob claim is preserved here and in disambiguation only, and no second source node is produced. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_Delete`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- onelake-api-parity.html 'Managed OneLake folders': 'OneLake also enforces a folder structure for Fabric items, protecting items and their managed subfolders from creation, deletion, or renaming through ADLS and Blob APIs.' Fabric-managed folders include the item's top-level folder (e.g. /MyLakehouse.lakehouse) and its first-level subfolders (e.g. /Files, /Tables). Deletion via this operation is blocked at the tenant/account, workspace/filesystem/container, item-root, and Fabric-managed-folder resource levels.
- onelake-api-parity.html: 'OneLake doesn't support creating, updating, or deleting workspaces or items through the ADLS APIs' -- the workspace/item lifecycle itself cannot be deleted through this operation.
- Deletion of user-created files/folders (including recursive directory delete) within/beneath managed folders IS permitted -- onelake-api-parity.html: 'You can perform CRUD operations on any folder or file created within these managed folders' -- and onelake-apis-in-action.html demonstrates DataLakeDirectoryClient.DeleteAsync on a user-created landing-zone directory, stating the ADLS API 'supports atomic directory deletion.'

## Application-owned decisions

- Durable allocation `onelake/42`.
- Slug `storage-dfs-delete`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
