---
plane: PowerBI
spotultra_id: "262"
operation_id: Pipelines_GetPipelineStageArtifacts
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 262 — Pipelines_GetPipelineStageArtifacts

## 1. Reviewing what's deployed to a test stage

Before promoting content to production, a team wants to see exactly which reports, dashboards, and datasets currently sit in the test stage's workspace, along with when each was last deployed. Getting the stage's artifacts gives that inventory.

## 2. Confirming deployment linkage before a promotion

A pipeline administrator wants to verify which items in the test stage will be updated by items from development, and which items in production will be updated by items from test. Getting the stage's artifacts shows the `sourceArtifactId` and `targetArtifactId` relationships for that stage.

## 3. Auditing content after a deployment

After running a deployment, someone wants to confirm which items actually changed and when. Getting the stage's artifacts and checking `lastDeploymentTime` shows what was most recently deployed into that stage's workspace.
