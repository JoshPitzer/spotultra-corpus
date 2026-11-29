---
plane: Fabric
spotultra_id: "35"
operation_id: DeploymentPipelines_ListDeploymentPipelineRoleAssignments
capability: user-access/pipeline-access/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

## Operation

GET `/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of principals — users, security groups, service principals, service principal profiles, or the entire tenant — that hold a role assignment on one specific Fabric deployment pipeline, together with the role each one holds. A deployment pipeline role assignment is what grants a principal administrative rights over that deployment pipeline: managing its stages, assigning content, and running deployments between stages.

The call only reads existing assignments; it does not create, change, or remove any of them. It targets a single deployment pipeline identified by its ID in the path, so the result reflects that one pipeline's access list, not the pipelines across a workspace or tenant.

For pipelines with many role assignments, the response can be paged using a `continuationToken` supplied on a follow-up request, so the full set of assignments can be retrieved in batches rather than all at once.

## What it returns or changes

The response is a `DeploymentPipelineRoleAssignments` object with a `value` array of `DeploymentPipelineRoleAssignment` entries. Each entry carries the assignment `id`, the `principal` that holds it (including the principal's own `id`, `displayName`, and `type` — User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant), and the `role` granted (currently only `Admin`). When more results remain, the response also includes a `continuationToken` and `continuationUri` for fetching the next page; both are absent once every assignment has been returned. Nothing in the tenant or the pipeline is changed by this call.

## Who can call it and at what scope

Results are scoped to the single deployment pipeline named in the request path, not tenant-wide: the caller sees only the role assignments on that one pipeline. The caller must hold an *admin* role on that deployment pipeline, and must present the `Pipeline.Read.All` or `Pipeline.ReadWrite.All` delegated scope. Both user identities and service principals or managed identities are supported.

## Limitations

A `429 Too Many Requests` response returns a `Retry-After` header indicating how long to wait before retrying. Results are pageable through `continuationToken` for pipelines with a large number of assignments. No preview/beta flag or plan restriction is stated.
