---
plane: Fabric
spotultra_id: "34"
operation_id: DeploymentPipelines_GetDeploymentPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 34 — DeploymentPipelines_GetDeploymentPipelineOperation

## Commonly confused with

### Fabric 33 — DeploymentPipelines_ListDeploymentPipelineOperations

Sibling 33 lists up to the 20 most recent deploy operations for a pipeline, without needing to know any specific operation id in advance.

Choose Fabric 33 when: you want to browse or review recent deployment history for a pipeline rather than one already-identified operation.
Choose this operation when: you already have a specific operation id and need its full details, including the execution plan.

### PowerBI 259 — Pipelines_GetPipelineOperations

Sibling 259 lists recent deploy operations for a pipeline on the Power BI plane, rather than retrieving one operation's details.

Choose PowerBI 259 when: you want a list of recent deployment history on the Power BI plane.
Choose this operation when: you want one specific operation's details on the Fabric plane.

### PowerBI 260 — Pipelines_GetPipelineOperation

Sibling 260 is the same single-operation-by-id retrieval, but issued against the Power BI plane (`api.powerbi.com`) instead of the Fabric plane.

Choose PowerBI 260 when: the pipeline is being addressed through the Power BI REST API surface rather than the Fabric REST API surface.
Choose this operation when: the pipeline is being addressed through the Fabric REST API surface.
