---
plane: Fabric
spotultra_id: "31"
operation_id: DeploymentPipelines_UpdateDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 31 — DeploymentPipelines_UpdateDeploymentPipeline

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "31"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Updates the properties of the specified deployment pipeline. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["patch"].summary`)
Permissions: the caller must have an *admin* deployment pipelines role. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["patch"].description`)
Required Delegated Scopes: Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["patch"].description`)
Request body (`UpdateDeploymentPipelineRequest`, "An updated display name and/or a description is required" (`definitions["UpdatePipelineRequest"].description`)): `displayName` (optional, string, maxLength 256), `description` (optional, string, maxLength 1024).

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/update-deployment-pipeline

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}`.
URI parameter: `deploymentPipelineId` (path, required, string uuid) — the deployment pipeline ID.
Response 200 OK returns the updated `DeploymentPipelineExtendedInfo`: `id`, `displayName`, `description`, and `stages`.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header.
