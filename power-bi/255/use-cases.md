---
plane: PowerBI
spotultra_id: "255"
operation_id: Pipelines_GetPipeline
capability: deployment-lifecycle/deployment-pipelines/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 255 — Pipelines_GetPipeline

## 1. Checking which workspace feeds which stage

A pipeline owner wants to confirm which workspace is assigned to the test stage of a Power BI deployment pipeline before promoting content into it. Retrieving the pipeline by ID with stages expanded shows the workspace assigned to each stage.

## 2. Reviewing a pipeline before editing it

Before changing a deployment pipeline's description, an owner wants to see its current display name and description exactly as they stand. Getting the pipeline by ID surfaces the current values to edit from.

## 3. Confirming a pipeline exists before automation touches it

An automation script needs to verify a deployment pipeline with a known ID still exists in Power BI before attempting to promote content through it. Getting the pipeline by ID confirms it exists and returns its current details.
