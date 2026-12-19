---
plane: OneLake
spotultra_id: "51"
operation_id: Path_Update
capability: onelake/storage-dfs/path-update-set-properties-action-setproperties
method: PATCH
path: /{workspaceGUID}/{itemGUID}/{itemRelativePath}
host: api.onelake.fabric.microsoft.com
is_write: true
document: evidence
---
# OneLake 51 — Path_Update

## Spec source

`tools/sources/authoring/onelake/actions/storage-dfs-patch-2babfa10cdd0.json` — the operation located by `"x-spotultra-spotultra-id": "51"` on the OneLake plane.

## Canonical wire key

`OneLake|api.onelake.fabric.microsoft.com|PATCH|/{workspaceGUID}/{itemGUID}/{itemRelativePath}|action=setProperties|`

## Authority

Selected by exact method and operationId from the pinned generated Storage file. Pinned Azure REST API specs commit df78633c3e09ab1455f524ed5917268668bc60fb, `specification/storage/data-plane/DataLakeStorage/stable/2026-06-06/generated_datalake.json`, operationId `Path_Update`. Pinned Microsoft Fabric docs commit 117562257ca0b91d0b8002314ea1e0288c9b85b9, `docs/onelake/onelake-api-parity.md` and `docs/onelake/onelake-access-api.md`, govern OneLake applicability, restrictions, canonical hosts, and the Storage token audience.

## Restrictions

- Operation is usable only on file/blob paths inside a Fabric data item and remains subject to OneLake item/folder authorization and managed-folder mutation limits.

## Application-owned decisions

- Durable allocation `onelake/51`.
- Slug `storage-dfs-path-update-set-properties-action-setproperties`: the operation's first protocol value, then its NFKD-normalized, hyphenated, lowercased operation title.
- Execution identity `either`: application-owned, grounded in the pinned `onelake-access-api.md` "Authorization" section (Microsoft Entra ID bearer-token authentication, not restricted to interactive user sign-in).
- Every parameter Microsoft's pinned OneLake API parity page states OneLake ignores (ownership, permission, and customer-provided-encryption controls, and access tier except onelake/41's fixed exception) is removed from this operation's captured request members.
- `x-ms-version` carries a required source `x-spotultra-fixed-value` of `2026-06-06`; the application inserts and verifies this value and it is never an agent input.

## Live action validation

A fresh setProperties request without an entity returned 200 with Content-Length 0. This action has neither a binary request body nor the recursive ACL response object.

## HTTP transport

Set Properties sends a zero content length and returns no entity. See the [operation reference](https://learn.microsoft.com/en-us/rest/api/storageservices/datalakestoragegen2/path/update).
