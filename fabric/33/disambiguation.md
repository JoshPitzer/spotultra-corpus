---
plane: Fabric
spotultra_id: "33"
operation_id: DeploymentPipelines_ListDeploymentPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 33 — DeploymentPipelines_ListDeploymentPipelineOperations

## Commonly confused with

### Fabric 34 — DeploymentPipelines_GetDeploymentPipelineOperation

Sibling 34 retrieves a single deploy operation by its operation id, including the deployment execution plan for that one operation, rather than a list of recent operations.

Choose Fabric 34 when: you already have a specific operation id and need its full details, including the step-by-step execution plan.
Choose this operation when: you want the recent history of deploy operations for a pipeline rather than the details of one already-known operation.

### PowerBI 259 — Pipelines_GetPipelineOperations

Sibling 259 is the same list-of-recent-operations call, but issued against the Power BI plane (`api.powerbi.com`) instead of the Fabric plane.

Choose PowerBI 259 when: the pipeline is being addressed through the Power BI REST API surface rather than the Fabric REST API surface.
Choose this operation when: the pipeline is being addressed through the Fabric REST API surface.

### PowerBI 260 — Pipelines_GetPipelineOperation

Sibling 260 retrieves a single deploy operation by id on the Power BI plane, rather than listing recent operations.

Choose PowerBI 260 when: you need one specific operation's details on the Power BI plane.
Choose this operation when: you want the recent history of deploy operations on the Fabric plane.
