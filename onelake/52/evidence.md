---
plane: OneLake
spotultra_id: "52"
operation_id: Path_Lease
capability: onelake/storage-dfs/path-lease-acquire
method: POST
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 52 — Path_Lease

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-post-b61a88e3c3f4.json` — the operation located by `"x-spotultra-spotultra-id": "52"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|POST|/{workspaceGUID}/{itemGUID}/{itemRelativePath}||x-ms-lease-action=acquire`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_Lease`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- No OneLake-specific restriction identified for Lease beyond the general file/blob-level write permission (contrast Create/Delete/Update, which are explicitly restricted from the Fabric-managed-folder-root and workspace/item-root level by the parity page's managed-folder prose); absence of a stated restriction is not itself positive proof no restriction exists.

## Application-owned decisions

- Durable allocation `onelake/52`.
- Slug `storage-dfs-path-lease-acquire`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Live action validation

A fresh acquire request without x-ms-lease-id returned 400 MissingRequiredHeader naming that header. The action-specific source now requires it. Successful acquisition through this POST remains unverified; the runtime does not handle lease inputs.
