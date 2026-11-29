---
plane: PowerBI
spotultra_id: "258"
operation_id: Pipelines_DeployAll
capability: deployment-lifecycle/deploy-pipeline/deploy-all
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deployAll
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 258 — Pipelines_DeployAll

## Commonly confused with

### Fabric 32 — DeploymentPipelines_DeployStageContent

This id runs on the Power BI plane against `api.powerbi.com` and always deploys every supported item from the source stage, with no item-selection field; sibling 32 runs on the Fabric plane against `api.fabric.microsoft.com` and covers both the full-stage and the chosen-subset cases through one endpoint.

Choose Fabric 32 when: the deployment pipeline and its items are managed through the Fabric REST API surface, whether the request deploys every supported item in the stage or a specific subset.
Choose this operation when: the deployment pipeline is managed through the Power BI REST API surface, and the intent is to deploy everything supported in the source stage with no item list involved.

### PowerBI 257 — Pipelines_SelectiveDeploy

This id deploys every supported item from the source stage as a whole; sibling 257 deploys only the items the caller explicitly lists.

Choose PowerBI 257 when: only specific, named items from the source stage should be promoted, leaving the rest behind.
Choose this operation when: the intent is to promote everything supported in the source stage as a whole, with no need to name individual items.
