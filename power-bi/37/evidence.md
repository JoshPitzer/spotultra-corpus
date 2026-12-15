---
plane: PowerBI
spotultra_id: "37"
operation_id: Groups_RestoreDeletedGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/restore
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/restore
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

## Spec source

`tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` — the operation located by `"x-spotultra-spotultra-id": "37"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/tenant-inventory-audit/actions/admin-groups.json` (spec record)

Restores a deleted workspace. "Use this API call to restore workspaces." (`paths["/v1.0/myorg/admin/groups/{groupId}/restore"]["post"].description`)
Permissions: the user must be a Fabric administrator. (`paths["/v1.0/myorg/admin/groups/{groupId}/restore"]["post"].description`)
Required Scope: Tenant.ReadWrite.All. (`paths["/v1.0/myorg/admin/groups/{groupId}/restore"]["post"].description`)
Limitations: maximum 200 requests per hour. (`paths["/v1.0/myorg/admin/groups/{groupId}/restore"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/admin/groups-restore-deleted-group-as-admin

The `groupId` path parameter (a UUID) identifies the deleted workspace to restore.
The reference marks `emailAddress` as required and lists `name` as optional. Its example includes both fields.

## Observed restore requirement

A restore request with only `emailAddress` returned HTTP 400 `InvalidRequest`. Supplying `name` for the same deleted workspace and owner returned HTTP 200. A subsequent workspace listing confirmed the restored workspace had the original ID and the supplied name. The corpus therefore requires both fields, including when restoring the original name.
