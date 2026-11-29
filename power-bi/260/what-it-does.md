---
plane: PowerBI
spotultra_id: "260"
operation_id: Pipelines_GetPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations/{operationId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 260 — Pipelines_GetPipelineOperation

## Operation

GET `/v1.0/myorg/pipelines/{pipelineId}/operations/{operationId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the full details of one specific deploy operation that ran on a Power BI deployment pipeline, identified by its operation id, including the deployment execution plan. Microsoft's documentation notes it is meant to be used to track the status of a deploy operation — for example, polling a still-running deployment until it completes.

The execution plan breaks the deployment down into the individual steps performed — one per artifact deployed (dataset, report, dashboard, dataflow, or datamart) — and for each step reports its type, status, whether the artifact was new, different, or identical to what already existed in the target stage before deployment, the source and target artifact identifiers and display names, and error details if that step failed.

## What it returns or changes

The response is a `PipelineOperation` object carrying: the operation id, type (`Deploy`), status (NotStarted, Executing, Succeeded, Failed), lastUpdatedTime, executionStartTime, executionEndTime, sourceStageOrder and targetStageOrder, performedBy, a note, a preDeploymentDiffInformation summary, and an executionPlan with the per-artifact deployment steps described above.

The only parameters are the two path identifiers — `pipelineId` and `operationId` — there are no optional query parameters.

## Who can call it and at what scope

Results are scoped to the single operation identified by `operationId` within the specific deployment pipeline identified by `pipelineId` — not tenant-wide. The required scope is Pipeline.ReadWrite.All or Pipeline.Read.All.

## Limitations

None stated.
