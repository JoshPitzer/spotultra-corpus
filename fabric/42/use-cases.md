---
plane: Fabric
spotultra_id: "42"
operation_id: DeploymentPipelines_ListDeploymentPipelineStageItems
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

## 1. Reviewing what's deployed to a test stage

Before promoting content to production, a team wants to see exactly which reports, semantic models, and other items currently sit in the test stage's workspace, along with when each was last deployed. Listing the stage's items gives that inventory.

## 2. Confirming deployment linkage before a promotion

A pipeline administrator wants to verify which items in the test stage will be updated by items from development, and which items in production will be updated by items from test. Listing the items shows the `sourceItemId` and `targetItemId` relationships for that stage.

## 3. Auditing content after a deployment

After running a deployment, someone wants to confirm which items actually changed and when. Listing the stage's items and checking `lastDeploymentTime` shows what was most recently deployed into that stage's workspace.
