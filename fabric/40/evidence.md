---
plane: Fabric
spotultra_id: "40"
operation_id: DeploymentPipelines_UpdateDeploymentPipelineStage
capability: deployment-lifecycle/pipeline-stages/update
method: PATCH
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 40 — DeploymentPipelines_UpdateDeploymentPipelineStage

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "40"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Updates the properties of the specified deployment pipeline stage." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}"]["patch"].summary`)
Permissions: "The caller must have an *admin* deployment pipelines role." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}"]["patch"].description`)
Required Delegated Scopes: "Pipeline.ReadWrite.All" (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/update-deployment-pipeline-stage

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}`.
Request body: `displayName` (required, string, max length 256 characters), `description` (optional, string, max length 1024 characters), `isPublic` (optional, boolean).
Response: the updated `DeploymentPipelineStage` object with `id`, `order`, `displayName`, `description`, `isPublic`, and, when applicable, `workspaceId`/`workspaceName`.
Error handling: a `429 Too Many Requests` response includes a `Retry-After` header stating how long to wait before retrying.
