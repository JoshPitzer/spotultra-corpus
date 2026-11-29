---
plane: Fabric
spotultra_id: "43"
operation_id: DeploymentPipelines_UnassignWorkspaceFromStage
capability: deployment-lifecycle/pipeline-stages/unassign-workspace
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 43 — DeploymentPipelines_UnassignWorkspaceFromStage

## Operation

POST `/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/unassignWorkspace` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes the workspace currently assigned to a specific stage of a deployment pipeline, leaving that stage without a workspace. It's the reverse of assigning a workspace to a stage: after this call, the stage no longer has a `workspaceId` or `workspaceName`, and its previously assigned workspace is free to be assigned elsewhere.

The request takes no body — it identifies the deployment pipeline and the stage by their IDs in the URL and detaches whatever workspace is currently assigned to that stage. The operation fails if there's an active deployment operation on the pipeline at the time of the call.

## What it returns or changes

The call removes the workspace assignment from the named stage within the deployment pipeline. On success it returns `200 OK` with no response body — the removal can be confirmed afterward by getting or listing the stage, which will no longer show `workspaceId`/`workspaceName`.

## Who can call it and at what scope

The caller must hold an admin role on the deployment pipeline itself, and the required delegated scope is Pipeline.ReadWrite.All. The effect is scoped to the single named stage within the single named pipeline — it does not affect other stages or pipelines. Both user identities and service principal / managed identities are supported.

## Limitations

The operation fails if there's an active deployment operation on the pipeline. A `429 Too Many Requests` response is possible, with a `Retry-After` header indicating how long to wait before retrying.
