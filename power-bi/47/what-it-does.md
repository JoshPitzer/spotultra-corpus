---
plane: PowerBI
spotultra_id: "47"
operation_id: Pipelines_UpdateUserAsAdmin
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 47 — Pipelines_UpdateUserAsAdmin

## Operation

POST `/v1.0/myorg/admin/pipelines/{pipelineId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation grants access to a Power BI deployment pipeline for a user, security group, or service principal ("app"). It works through the Power BI Admin API, so it can grant access on any deployment pipeline in the tenant by its ID, regardless of whether the caller personally administers that pipeline.

The caller identifies the target pipeline in the path and supplies, in the request body, the principal to grant access to (its identifier and principal type) and the access right to grant, currently only `Admin`, which grants administrator rights to the deployment pipeline.

## What it returns or changes

This is a write: it changes the deployment pipeline's access by granting the named principal the specified access right. A successful call returns a 200 OK with no response body. The request body's `identifier` and `principalType` determine who is granted access — a UPN for a `User`, an object ID for a `Group` or `App` — and `accessRight` determines what right they receive.

## Who can call it and at what scope

This is a tenant-wide admin operation: it can grant access on any deployment pipeline in the tenant, not only pipelines the caller personally administers. The caller must have administrator rights, and must present the `Tenant.ReadWrite.All` delegated scope.

## Limitations

Maximum 200 requests per hour.
