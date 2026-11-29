---
plane: Fabric
spotultra_id: "32"
operation_id: DeploymentPipelines_DeployStageContent
capability: deployment-lifecycle/deploy-pipeline/deploy-stage-content
method: POST
path: /v1/deploymentPipelines/{deploymentPipelineId}/deploy
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 32 — DeploymentPipelines_DeployStageContent

## Commonly confused with

### PowerBI 257 — Pipelines_SelectiveDeploy

This id runs on the Fabric plane against `api.fabric.microsoft.com` and covers both the full-stage and the chosen-subset cases through one endpoint; sibling 257 runs on the Power BI plane against `api.powerbi.com` and is dedicated specifically to deploying a caller-chosen subset of items.

Choose PowerBI 257 when: the deployment pipeline and its items are managed through the Power BI REST API surface, and the request needs to name a specific set of dashboards, reports, dataflows, datamarts, or datasets to deploy.
Choose this operation when: the deployment pipeline is managed through the Fabric REST API surface, whether the request deploys every supported item in the stage or names a specific subset.

### PowerBI 258 — Pipelines_DeployAll

This id runs on the Fabric plane and covers both the full-stage and the chosen-subset cases through one endpoint; sibling 258 runs on the Power BI plane and is dedicated specifically to deploying every supported item from the stage, with no item-selection option.

Choose PowerBI 258 when: the deployment pipeline and its items are managed through the Power BI REST API surface, and the intent is to deploy everything supported in the source stage with no item list involved.
Choose this operation when: the deployment pipeline is managed through the Fabric REST API surface, whether the request deploys every supported item in the stage or names a specific subset.
