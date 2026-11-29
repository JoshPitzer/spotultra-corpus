---
plane: PowerBI
spotultra_id: "267"
operation_id: Pipelines_DeletePipelineUser
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1.0/myorg/pipelines/{pipelineId}/users/{identifier}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 267 — Pipelines_DeletePipelineUser

## Operation

DELETE `/v1.0/myorg/pipelines/{pipelineId}/users/{identifier}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation removes an existing user's, security group's, or service principal's access from a Power BI deployment pipeline. It works through the standard (non-admin) Power BI pipelines API, so it removes access on a deployment pipeline the caller already has access to, rather than any pipeline in the tenant.

The principal to remove is identified in the path: a user's UPN for a `User` principal, or the object ID for a `Group` or service principal. Once removed, that principal no longer has any access right on the pipeline; every other principal's access is left untouched.

## What it returns or changes

This is a write: it changes the deployment pipeline's access by removing the named principal's access right. A successful call returns a 200 OK with no response body.

## Who can call it and at what scope

The removal is scoped to a deployment pipeline the caller already has access to, not tenant-wide: this is not an admin action that can target any pipeline in the organization. The caller must present the `Pipeline.ReadWrite.All` delegated scope.

## Limitations

None stated.
