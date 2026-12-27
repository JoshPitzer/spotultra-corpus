---
plane: Fabric
spotultra_id: "34"
operation_id: DeploymentPipelines_GetDeploymentPipelineOperation
capability: deployment-lifecycle/pipeline-operations/get
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 34 — DeploymentPipelines_GetDeploymentPipelineOperation

## Operation

GET `/v1/deploymentPipelines/{deploymentPipelineId}/operations/{operationId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full details of one specific deploy operation that ran on a deployment pipeline, identified by its operation id. Unlike a list of recent operations, this returns everything known about that single deployment, including its deployment execution plan.

The execution plan breaks the deployment down into the individual steps that were performed — one per Fabric item deployed, and one for each job of a deployment plan, which has no source item ID — and for each step reports its status, whether the item was new, different, or identical to what already existed in the target stage before deployment, the source and target item identifiers and display names, and error details if that step failed. This makes it possible to inspect exactly what happened during a specific deployment, item by item, rather than just seeing an overall pass/fail summary.

Because Fabric deployment pipelines move content — reports, semantic models, lakehouses, and other item types — between stages such as development, test, and production, this operation is the way to drill into one particular promotion after the fact, or to poll a still-running deployment for its current status.

## What it returns or changes

The response is a `DeploymentPipelineOperationExtendedInfo` object carrying: the operation id, type (`Deploy`), status (NotStarted, Running, Succeeded, Failed), lastUpdatedTime, executionStartTime, executionEndTime, sourceStageId, targetStageId, performedBy, a preDeploymentDiffInformation summary, an optional note, and an executionPlan with the per-item deployment steps described above.

The only parameters are the two path identifiers — `deploymentPipelineId` and `operationId` — there are no optional query parameters.

## Who can call it and at what scope

Results are scoped to the single operation identified by `operationId` within the specific deployment pipeline identified by `deploymentPipelineId` — not tenant-wide. The caller must hold an admin role on the deployment pipeline. The required delegated scope is Pipeline.Read.All or Pipeline.ReadWrite.All. Both user identities and service principal/managed identities are supported.

## Limitations

None stated beyond the standard service rate limit: a 429 Too Many Requests response includes a `Retry-After` header indicating how long to wait before retrying.
