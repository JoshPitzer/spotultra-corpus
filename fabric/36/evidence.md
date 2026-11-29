---
plane: Fabric
spotultra_id: "36"
operation_id: DeploymentPipelines_AddDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/grant
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 36 — DeploymentPipelines_AddDeploymentPipelineRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "36"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Adds a deployment pipeline role assignment. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments"]["post"].summary`)
Permissions: the caller must have an *admin* deployment pipelines role. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments"]["post"].description`)
Required Delegated Scopes: Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/add-deployment-pipeline-role-assignment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `POST https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments`.
Request body (`AddDeploymentPipelineRoleAssignmentRequest`): `principal` (required — the principal to assign: User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant, identified by `id` and `type`) and `role` (required — the deployment pipeline role, currently only `Admin`).
Response 200 OK returns `DeploymentPipelineRoleAssignment`: the new assignment's `id`, the `principal`, and the `role` granted.
Sample requests assign the `Admin` role (the only `role` value the contract allows) to a `Group`, a `ServicePrincipal` and a `User` principal, each sending the required `principal` (`id`, `type`) and `role`, and each 200 response returns the created assignment with the same `id` as the principal.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes' common error code: `UnknownError` — an error occurred.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/deploymentPipelines/{deploymentPipelineId}/roleAssignments"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+principal.groupDetails.groupType]`
- `body.members[+principal.servicePrincipalDetails.aadAppId]`
- `body.members[+principal.servicePrincipalProfileDetails.parentPrincipal]`
- `body.members[+principal.userDetails.userPrincipalName]`
- `body.discriminators`
- `response.variants[200].members[+principal.groupDetails.groupType]`
- `response.variants[200].members[+principal.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+principal.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+principal.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
