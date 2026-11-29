---
plane: PowerBI
spotultra_id: "265"
operation_id: Pipelines_GetPipelineUsers
capability: user-access/pipeline-access/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/users
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 265 — Pipelines_GetPipelineUsers

## Operation

GET `/v1.0/myorg/pipelines/{pipelineId}/users` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of users, security groups, and service principals ("apps") that have access to a specific Power BI deployment pipeline, along with the access right each one holds. It works through the standard (non-admin) Power BI pipelines API, so it operates against a deployment pipeline the caller already has access to, rather than any pipeline in the tenant.

The call only reads the pipeline's current access list; it does not add or remove any user's access.

## What it returns or changes

The response is a `PipelineUsers` OData wrapper with a `value` array of `PipelineUser` entries. Each entry gives an `identifier` (the user's UPN for a `User` principal, or the object ID for a `Group` or `App` principal), the `principalType` (`User`, `Group`, or `App`), and the `accessRight` granted (currently only `Admin`, which grants administrator rights to the deployment pipeline). Nothing in the tenant or the pipeline is changed by this call.

## Who can call it and at what scope

Results are scoped to the caller's own access: this operation lists users on a deployment pipeline the calling user or service principal already has access to — it is not a tenant-wide admin listing across every pipeline in the organization. The caller must present the `Pipeline.Read.All` or `Pipeline.ReadWrite.All` delegated scope.

## Limitations

None stated.
