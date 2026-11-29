---
plane: PowerBI
spotultra_id: "259"
operation_id: Pipelines_GetPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 259 — Pipelines_GetPipelineOperations

## Use this when

- You want to see the recent history of deployments that have run on a Power BI deployment pipeline.
- You need to check whether the last few deployments between pipeline stages succeeded or failed.
- You want to review who deployed content through a pipeline and when.
- You're building an audit trail of deployment activity across a pipeline's Development, Test, and Production stages.
- You want a summary of how many artifacts were new, changed, or unchanged in recent deployments before reviewing them further.
