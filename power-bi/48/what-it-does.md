---
plane: PowerBI
spotultra_id: "48"
operation_id: Pipelines_DeleteUserAsAdmin
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 48 — Pipelines_DeleteUserAsAdmin

## Operation

DELETE `/v1.0/myorg/admin/pipelines/{pipelineId}/users/{identifier}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation removes an existing user's, security group's, or service principal's access from a specified Power BI deployment pipeline. It works through the Power BI Admin API, so it can target any deployment pipeline in the tenant by its ID, regardless of whether the caller personally administers that pipeline.

The principal to remove is identified in the path: a user's UPN for a `User` principal, or the object ID for a `Group` or service principal. Once removed, that principal no longer has any access right on the pipeline; every other principal's access is left untouched.

## What it returns or changes

This is a write: it changes the deployment pipeline's access by removing the named principal's access right. A successful call returns a 200 OK with no response body.

## Who can call it and at what scope

This is a tenant-wide admin operation: it can remove access from any deployment pipeline in the tenant, not only pipelines the caller personally administers. The caller must have administrator rights, and must present the `Tenant.ReadWrite.All` delegated scope.

## Limitations

Maximum 200 requests per hour.
