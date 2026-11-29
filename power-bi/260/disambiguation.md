---
plane: PowerBI
spotultra_id: "260"
operation_id: Pipelines_GetPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations/{operationId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 260 — Pipelines_GetPipelineOperation

## Commonly confused with

### Fabric 33 — DeploymentPipelines_ListDeploymentPipelineOperations

Sibling 33 lists recent deploy operations on the Fabric plane, rather than retrieving one operation's details.

Choose Fabric 33 when: you want a list of recent deployment history on the Fabric plane.
Choose this operation when: you want one specific operation's details on the Power BI plane.

### Fabric 34 — DeploymentPipelines_GetDeploymentPipelineOperation

Sibling 34 is the same single-operation-by-id retrieval, but issued against the Fabric plane (`api.fabric.microsoft.com`) instead of the Power BI plane.

Choose Fabric 34 when: the pipeline is being addressed through the Fabric REST API surface.
Choose this operation when: the pipeline is being addressed through the Power BI REST API surface.

### PowerBI 259 — Pipelines_GetPipelineOperations

Sibling 259 lists up to the 20 most recent deploy operations for a pipeline, without needing to know any specific operation id in advance.

Choose PowerBI 259 when: you want to browse or review recent deployment history for a pipeline rather than one already-identified operation.
Choose this operation when: you already have a specific operation id and need its full details, including the execution plan.
