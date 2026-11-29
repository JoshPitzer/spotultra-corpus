---
plane: OneLake
spotultra_id: "60"
operation_id: Path_Create
capability: onelake/storage-dfs/path-create-create-directory-resource-directory
method: PUT
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 60 — Path_Create

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-put-1990d317f124.json` — the operation located by `"x-spotultra-spotultra-id": "60"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PUT|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|resource=directory|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_Create`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Cannot create a folder exactly at the Fabric-managed-folder-root level or at the workspace/item root (same managed-folder rule as Create File). Creating a folder within/beneath a managed folder or inside a user-created folder is directly evidenced by the parity page's own worked example cited above.

## Application-owned decisions

- Durable allocation `onelake/60`.
- Slug `storage-dfs-path-create-create-directory-resource-directory`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
