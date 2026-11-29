---
plane: OneLake
spotultra_id: "46"
operation_id: Path_GetProperties
capability: onelake/storage-dfs/path-get-properties-get-access-control-list-action-getaccesscontrol
method: HEAD
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: false
document: evidence
---
# OneLake 46 — Path_GetProperties

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-head-4350a3876b2d.json` — the operation located by `"x-spotultra-spotultra-id": "46"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|HEAD|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|action=getAccessControl|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_GetProperties`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Returned x-ms-owner and x-ms-group values are always the fixed literal '$superuser', not the actual owner. x-ms-permissions always returns '---------'. x-ms-acl returns Fabric role-based permissions converted to a POSIX ACL string, not a user-set ACL -- HNS ACL semantics are not honored by OneLake for this read (onelake-api-parity.html, response-header-differences note).

## Application-owned decisions

- Durable allocation `onelake/46`.
- Slug `storage-dfs-path-get-properties-get-access-control-list-action-getaccesscontrol`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.
- This operation specializes the shared DFS `Path_GetProperties` node with a fixed `action` value already present in that node's own enum; onelake/44 remains the unfixed general form.
