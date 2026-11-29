---
plane: Fabric
spotultra_id: "30"
operation_id: DeploymentPipelines_GetDeploymentPipeline
capability: deployment-lifecycle/deployment-pipelines/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 30 — DeploymentPipelines_GetDeploymentPipeline

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` — the operation located by `"x-spotultra-spotultra-id": "30"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/deployment-pipelines.json` (spec record)

Returns the specified deployment pipeline metadata. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["get"].summary`)
Permissions: the caller must have an *admin* deployment pipelines role. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["get"].description`)
Required Delegated Scopes: Pipeline.Read.All or Pipeline.ReadWrite.All. (`paths["/v1/deploymentPipelines/{deploymentPipelineId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/get-deployment-pipeline

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}`.
URI parameter: `deploymentPipelineId` (path, required, string uuid) — the deployment pipeline ID.
Response 200 OK returns a `DeploymentPipelineExtendedInfo`: `id`, `displayName`, `description`, and `stages` (array of `DeploymentPipelineStage`, each with `id`, `order`, `displayName`, `description`, `workspaceId`, `workspaceName`, `isPublic`), where `workspaceId`/`workspaceName` appear only when a workspace is assigned to that stage and, for `workspaceName`, only when the caller has access to that workspace.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header.
