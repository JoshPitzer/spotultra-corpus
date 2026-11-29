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

The request body must supply `emailAddress`, the email address of the owner the restored workspace should have, and may optionally supply `name`, the name the restored workspace should have. The path parameter identifies which deleted workspace to restore.

## What it returns or changes

This call restores the deleted workspace in the tenant, with its owner set to the supplied `emailAddress` and, when supplied, its name set to the given `name`. A successful call returns 200 OK with no response body.

## Who can call it and at what scope

This is a PowerBI tenant-admin operation, under the `/admin/` path. It acts on any deleted workspace in the tenant identified by `groupId`; the authority to restore it is tenant administrative authority, not any relationship the caller has to the deleted workspace. The user must be a Fabric administrator. The required delegated scope is Tenant.ReadWrite.All. The documentation does not describe service-principal authentication for this specific operation.

## Limitations

Maximum 200 requests per hour.
