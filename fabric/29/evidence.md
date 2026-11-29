---
plane: Fabric
spotultra_id: "29"
operation_id: DeploymentPipelines_DeleteDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/delete
method: DELETE
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 29 — DeploymentPipelines_DeleteDeploymentPipeline

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "29"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Deletes the specified deployment pipeline. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["delete"].summary`)
Permissions: the caller must have an *admin* deployment pipelines role. This operation will fail if there's an active deployment operation. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["delete"].description`)
Required Delegated Scopes: Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/delete-deployment-pipeline

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `DELETE https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}`.
URI parameter: `deploymentPipelineId` (path, required, string uuid) — the deployment pipeline ID.
Response 200 OK: request completed successfully, with no response body.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header.
