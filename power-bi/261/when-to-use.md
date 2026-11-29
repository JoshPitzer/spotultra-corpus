---
plane: PowerBI
spotultra_id: "261"
operation_id: Pipelines_GetPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 261 — Pipelines_GetPipelineStages

## Use this when

- You want to see every stage of a Power BI deployment pipeline, in order, in one call.
- You need to check which stages in a pipeline currently have a workspace assigned and which don't.
- You're reviewing a pipeline's development-to-production flow and need each stage's order and workspace.
- You want the stage order number for a pipeline so you can look up or manage a specific stage afterward.
- You're auditing a pipeline's structure across all its stages rather than inspecting one stage at a time.
