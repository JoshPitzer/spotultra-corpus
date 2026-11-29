---
plane: PowerBI
spotultra_id: "259"
operation_id: Pipelines_GetPipelineOperations
capability: deployment-lifecycle/pipeline-operations/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/operations
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 259 — Pipelines_GetPipelineOperations

## Operation

GET `/v1.0/myorg/pipelines/{pipelineId}/operations` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns a list of the up-to-20 most recent deploy operations performed on a specified Power BI deployment pipeline. A deployment pipeline moves Power BI content — reports, semantic models (datasets), dashboards, dataflows, and datamarts — between stages such as development, test, and production, and each promotion between stages creates a deploy operation record.

Calling this operation returns those deploy operation records for the given pipeline. Each record includes the operation's status (not started, executing, succeeded, or failed), when it started and ended, which numbered stage it deployed from and to, who performed it, and a summary of how many artifacts were new, different, or unchanged relative to the target stage before deployment.

## What it returns or changes

The response is a `PipelineOperations` OData wrapper with a `value` array of `PipelineOperation` records. Each record carries: the operation id, its type (`Deploy`), its status, lastUpdatedTime, executionStartTime, executionEndTime, sourceStageOrder and targetStageOrder (numeric identifiers where Development is 0, Test is 1, and Production is 2), performedBy (identifying the user or service principal that performed the deployment), a preDeploymentDiffInformation summary of new/different/unchanged artifact counts, and an optional note describing the deployment.

There are no optional query parameters documented for this operation beyond the required `pipelineId` path parameter.

## Who can call it and at what scope

Results are scoped to the specific deployment pipeline identified by `pipelineId` in the path — the caller sees only that pipeline's deploy operation history, not tenant-wide operation history. The required scope is Pipeline.ReadWrite.All or Pipeline.Read.All.

## Limitations

The list returns at most the 20 most recent deploy operations for the pipeline. None stated beyond that limit.
