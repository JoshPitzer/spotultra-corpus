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
The request body is a `GroupRestoreRequest`, requiring `emailAddress` (the email address of the owner of the group to be restored) and optionally `name` (the name of the group to be restored).
The sample request is `POST /v1.0/myorg/admin/groups/{groupId}/restore` with a JSON body carrying the required `emailAddress` string and the optional `name` string, returning 200 OK with no response body.
