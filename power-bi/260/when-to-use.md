---
plane: PowerBI
spotultra_id: "260"
operation_id: Pipelines_GetPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations/{operationId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 260 — Pipelines_GetPipelineOperation

## Use this when

- You already know which deployment operation you care about and need its full details.
- You want to see exactly which artifacts were deployed, and whether each one was new, changed, or identical to the target.
- A deployment failed and you need to find out which specific artifact's deployment step caused the failure.
- You want to check whether a deployment is still executing, and poll its current status until it finishes.
- You need the deployment execution plan — the ordered, artifact-by-artifact breakdown of what a deployment did.
- You're investigating one particular promotion between pipeline stages after the fact.
