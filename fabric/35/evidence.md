---
plane: Fabric
spotultra_id: "35"
operation_id: DeploymentPipelines_ListDeploymentPipelineRoleAssignments
capability: user-access/pipeline-access/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 35 — DeploymentPipelines_ListDeploymentPipelineRoleAssignments

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "35"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Returns a list of deployment pipeline role assignments. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments"]["get"].summary`)
Permissions: the caller must have an *admin* deployment pipelines role. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments"]["get"].description`)
Required Delegated Scopes: Pipeline.Read.All or Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments"]["get"].description`)
Response 200 OK returns `DeploymentPipelineRoleAssignments`: a `value` array of `DeploymentPipelineRoleAssignment` objects, each with `id` (the assignment ID), `principal` (the assigned principal — User, ServicePrincipal, Group, ServicePrincipalProfile, or EntireTenant, with `id`, `displayName`, `type`), and `role` (the deployment pipeline role, currently only `Admin`, described as "Enables administrative access to the deployment pipeline" (`definitions["deploymentPipelines.DeploymentPipelineRole"]["x-ms-enum"].values[0].description`)).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/list-deployment-pipeline-role-assignments

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `GET https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments`, with an optional `continuationToken` query parameter for retrieving the next page of results.
The response also carries `continuationToken` / `continuationUri` for the next result batch; both are removed from the response once there are no more records.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header indicating how long to wait before retrying.
Other status codes' common error code: `UnknownError` — an error occurred.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/deploymentPipelines/{deploymentPipelineId}/roleAssignments"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+principal.groupDetails.groupType]`
- `response.variants[200].members[value].items.members[+principal.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[value].items.members[+principal.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[value].items.members[+principal.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
