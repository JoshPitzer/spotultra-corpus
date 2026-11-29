---
plane: Fabric
spotultra_id: "41"
operation_id: DeploymentPipelines_AssignWorkspaceToStage
capability: deployment-lifecycle/pipeline-stages/assign-workspace
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 41 — DeploymentPipelines_AssignWorkspaceToStage

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "41"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Assigns the specified workspace to the specified deployment pipeline stage. This operation will fail if there's an active deployment operation." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace"]["post"].summary`, `paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace"]["post"].description`)
Permissions: "The caller must have an *admin* deployment pipelines role. The caller must have an *admin* workspace role." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace"]["post"].description`)
Required Delegated Scopes: "Pipeline.ReadWrite.All and Workspace.ReadWrite.All" (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace"]["post"].description`)
Limitations: "The specified deployment pipeline stage must not be assigned to any other workspace. Only workspace admins can assign it to a deployment pipeline stage. The specified workspace isn't assigned to any other deployment pipeline stage." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/assign-workspace-to-stage

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/assignWorkspace`.
Request body: `workspaceId` (required, string, uuid) — the workspace ID.
Response: `200 OK` with no response body on success.
Error handling: a `429 Too Many Requests` response includes a `Retry-After` header stating how long to wait before retrying.
