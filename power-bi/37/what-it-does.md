---
plane: PowerBI
spotultra_id: "37"
operation_id: Groups_RestoreDeletedGroupAsAdmin
capability: tenant-inventory-audit/admin-groups/restore
method: POST
path: /v1.0/myorg/admin/groups/{groupId}/restore
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 37 — Groups_RestoreDeletedGroupAsAdmin

## Operation

POST `/v1.0/myorg/admin/groups/{groupId}/restore` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation restores a deleted workspace, identified by `groupId`, as a tenant administrator. It is a write: it brings a workspace that had been deleted back into existence, rather than reading or modifying an already-active workspace.

Supply both `name` and `emailAddress` in the request body. Use the original workspace name to keep it unchanged, or supply the desired new name. The path parameter `groupId` identifies the deleted workspace.

## What it returns or changes

The restored workspace uses the supplied `name` and the owner identified by `emailAddress`. A successful call returns 200 OK with no response body.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. It acts on any deleted workspace in the tenant identified by `groupId`; the authority to restore it is tenant administrative authority, not any relationship the caller has to the deleted workspace. The user must be a Fabric administrator. The required delegated scope is Tenant.ReadWrite.All. The documentation does not describe service-principal authentication for this specific operation.

## Limitations

Maximum 200 requests per hour.
