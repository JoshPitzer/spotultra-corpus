---
plane: PowerBI
spotultra_id: "259"
operation_id: Pipelines_GetPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 259 — Pipelines_GetPipelineOperations

## Commonly confused with

### Fabric 33 — DeploymentPipelines_ListDeploymentPipelineOperations

Sibling 33 is the same list-of-recent-operations call, but issued against the Fabric plane (`api.fabric.microsoft.com`) instead of the Power BI plane.

Choose Fabric 33 when: the pipeline is being addressed through the Fabric REST API surface.
Choose this operation when: the pipeline is being addressed through the Power BI REST API surface.

### Fabric 34 — DeploymentPipelines_GetDeploymentPipelineOperation

Sibling 34 retrieves a single deploy operation by its operation id on the Fabric plane, including the deployment execution plan, rather than a list of recent operations.

Choose Fabric 34 when: you already have a specific operation id and need its full details on the Fabric plane.
Choose this operation when: you want the recent history of deploy operations for a pipeline rather than the details of one already-known operation.

### PowerBI 260 — Pipelines_GetPipelineOperation

Sibling 260 retrieves a single deploy operation by id, rather than listing recent operations.

Choose PowerBI 260 when: you already have a specific operation id and need its full details, including the deployment execution plan.
Choose this operation when: you want the recent history of deploy operations for a pipeline rather than the details of one already-known operation.
