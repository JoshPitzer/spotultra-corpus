---
plane: PowerBI
spotultra_id: "266"
operation_id: Pipelines_UpdatePipelineUser
capability: user-access/pipeline-access/grant
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 266 — Pipelines_UpdatePipelineUser

## Operation

POST `/v1.0/myorg/pipelines/{pipelineId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation grants access to a Power BI deployment pipeline for a user, security group, or service principal ("app"). It works through the standard (non-admin) Power BI pipelines API, so it grants access on a deployment pipeline the caller already has access to, rather than any pipeline in the tenant.

The caller identifies the target pipeline in the path and supplies, in the request body, the principal to grant access to (its identifier and principal type) and the access right to grant, currently only `Admin`, which grants administrator rights to the deployment pipeline.

## What it returns or changes

This is a write: it changes the deployment pipeline's access by granting the named principal the specified access right. A successful call returns a 200 OK with no response body. The request body's `identifier` and `principalType` determine who is granted access — a UPN for a `User`, an object ID for a `Group` or `App` — and `accessRight` determines what right they receive.

## Who can call it and at what scope

The grant is scoped to a deployment pipeline the caller already has access to, not tenant-wide: this is not an admin action that can target any pipeline in the organization. The caller must present the `Pipeline.ReadWrite.All` delegated scope.

## Limitations

None stated.
