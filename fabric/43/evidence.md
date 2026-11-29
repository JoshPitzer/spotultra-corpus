---
plane: Fabric
spotultra_id: "43"
operation_id: DeploymentPipelines_UnassignWorkspaceFromStage
capability: deployment-lifecycle/pipeline-stages/unassign-workspace
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "43"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Unassigns the workspace from the specified stage in the specified deployment pipeline. This operation will fail if there's an active deployment operation." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace"]["post"].summary`, `paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace"]["post"].description`)
Permissions: "The caller must have an *admin* deployment pipelines role." (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace"]["post"].description`)
Required Delegated Scopes: "Pipeline.ReadWrite.All" (`paths["/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/deployment-pipelines/unassign-workspace-from-stage

Supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace`. No request body.
Response: `200 OK` with no response body on success.
Error handling: a `429 Too Many Requests` response includes a `Retry-After` header stating how long to wait before retrying.
