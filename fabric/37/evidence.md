---
plane: Fabric
spotultra_id: "37"
operation_id: DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment
capability: user-access/pipeline-access/remove
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 37 — DeploymentPipelines_DeleteDeploymentPipelineRoleAssignment

## Spec source

`tools/sources/authoring/user-access/actions/pipeline-access.json` — the operation located by `"x-spotultra-spotultra-id": "37"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/user-access/actions/pipeline-access.json` (spec record)

Deletes the specified deployment pipeline role assignment. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}"]["delete"].summary`)
Permissions: the caller must have an *admin* deployment pipelines role. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}"]["delete"].description`)
Required Delegated Scopes: Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/delete-deployment-pipeline-role-assignment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI: `DELETE https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}`.
URI parameters: `deploymentPipelineId` (path, required, uuid) and `principalId` (path, required, uuid) — the principal whose role assignment is removed.
Response: 200 OK on success, with no response body shown in the examples.
429 Too Many Requests returns an `ErrorResponse` with a `Retry-After` header.
Other status codes' common error code: `UnknownError` — an error occurred.
Sample requests remove the role assignment of a `Group` principal and of a `ServicePrincipal` principal with `DELETE https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/roleAssignments/{principalId}`, addressing each by its principal ID, and each returns status code 200.
