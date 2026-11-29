---
plane: PowerBI
spotultra_id: "258"
operation_id: Pipelines_DeployAll
capability: deployment-lifecycle/deploy-pipeline/deploy-all
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deployAll
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 258 — Pipelines_DeployAll

## Operation

POST `/v1.0/myorg/pipelines/{pipelineId}/deployAll` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation deploys every supported item from the source stage of a Power BI deployment pipeline into the next stage. The caller identifies the source stage by its numeric order (Development is 0, Test is 1, Production is 2); unlike a selective deployment, there is no field for naming individual items — the whole stage's supported content moves forward as one unit. Items in the source stage that Power BI deployment pipelines don't support are left out, per Microsoft's documented list of unsupported items.

The deployment can also run backward, from a later stage to an earlier one, when the caller sets `isBackwardDeployment` to true.

## What it returns or changes

The request is accepted with a 202 response carrying a PipelineOperation object: an operation id, its type (Deploy), status (NotStarted, Executing, Succeeded, or Failed), timestamps for when it was last updated and when execution started and ended, and the source and target stage orders. The accepted deployment is followed by PowerBI 260 (`Pipelines_GetPipelineOperation`), with the answer's `id` as its `operationId` and the same `pipelineId`: `NotStarted` and `Executing` mean it is still running, `Succeeded` that it finished and `Failed` that it did not. That read's answer is the result; there is no separate result to fetch. The deployment writes to the target stage's workspace, creating or overwriting the supported Power BI items there to match the source stage.

Notable optional parameters: `newWorkspace` supplies the name and capacity needed when the target stage has no workspace assigned yet; `note` attaches a free-text description to the deployment; `options` controls deployment-wide behaviors such as whether creating or overwriting items in the target is allowed, whether a schema mismatch may purge target data, and whether paginated report ownership can be taken over; `updateAppSettings` controls whether the target workspace's org app is updated with the newly deployed items.

## Who can call it and at what scope

This operation is scoped to the specific deployment pipeline and its two workspaces, not tenant-wide. The user must be at least a contributor on both the source and target deployment workspaces. The required scope is Pipeline.Deploy.

## Limitations

Maximum 300 deployed items per request.
