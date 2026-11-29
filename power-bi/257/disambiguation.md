---
plane: PowerBI
spotultra_id: "257"
operation_id: Pipelines_SelectiveDeploy
capability: deployment-lifecycle/deploy-pipeline/selective-deploy
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deploy
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 257 — Pipelines_SelectiveDeploy

## Commonly confused with

### Fabric 32 — DeploymentPipelines_DeployStageContent

This id runs on the Power BI plane against `api.powerbi.com` and is dedicated specifically to deploying a caller-chosen subset of items; sibling 32 runs on the Fabric plane against `api.fabric.microsoft.com` and covers both the full-stage and the chosen-subset cases through one endpoint.

Choose Fabric 32 when: the deployment pipeline and its items are managed through the Fabric REST API surface, whether the request deploys every supported item in the stage or a specific subset.
Choose this operation when: the deployment pipeline is managed through the Power BI REST API surface, and the request needs to name a specific set of dashboards, reports, dataflows, datamarts, or datasets to deploy.

### PowerBI 258 — Pipelines_DeployAll

This id deploys only the items the caller explicitly lists; sibling 258 deploys every supported item from the source stage, with no item-selection option.

Choose PowerBI 258 when: the intent is to promote everything supported in the source stage as a whole, with no need to name individual items.
Choose this operation when: only specific, named items from the source stage should be promoted, leaving the rest behind.
