---
plane: Fabric
spotultra_id: "39"
operation_id: DeploymentPipelines_GetDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 39 — DeploymentPipelines_GetDeploymentPipelineStage

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "39"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Returns the specified deployment pipeline stage metadata." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}"]["get"].summary`)
Permissions: "The caller must have an *admin* deployment pipelines role." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}"]["get"].description`)
Required Delegated Scopes: "Pipeline.Read.All or Pipeline.ReadWrite.All" (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/get-deployment-pipeline-stage

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}`.
Response: a `DeploymentPipelineStage` object with `id`, `order`, `displayName`, `description`, `isPublic`, and — only applicable when a workspace is assigned — `workspaceId` and `workspaceName`.
Error handling: a `429 Too Many Requests` response includes a `Retry-After` header stating how long to wait before retrying.
