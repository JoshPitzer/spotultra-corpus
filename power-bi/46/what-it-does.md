---
plane: PowerBI
spotultra_id: "46"
operation_id: Pipelines_GetPipelineUsersAsAdmin
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 46 — Pipelines_GetPipelineUsersAsAdmin

## Operation

GET `/v1.0/myorg/admin/pipelines/{pipelineId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of users, security groups, and service principals ("apps") that have access to a specified Power BI deployment pipeline, along with the access right each one holds. It works through the Power BI Admin API, so it can target any deployment pipeline in the tenant by its ID, regardless of whether the caller personally has access to that pipeline.

The call only reads the pipeline's current access list; it does not add or remove any user's access.

## What it returns or changes

The response is a `PipelineUsers` OData wrapper with a `value` array of `PipelineUser` entries. Each entry gives an `identifier` (the UPN for a `User` principal, or the object ID for a `Group` or `App` principal), the `principalType` (`User`, `Group`, or `App`), and the `accessRight` granted (currently only `Admin`). Nothing in the tenant or the pipeline is changed by this call.

## Who can call it and at what scope

This is a tenant-wide admin operation: it can return the user list for any deployment pipeline in the tenant, not only pipelines the caller personally administers. The caller must have administrator rights, or authenticate using a service principal, and must present the `Tenant.Read.All` or `Tenant.ReadWrite.All` delegated scope.

## Limitations

Maximum 200 requests per hour.
