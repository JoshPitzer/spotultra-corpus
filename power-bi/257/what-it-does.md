---
plane: PowerBI
spotultra_id: "257"
operation_id: Pipelines_SelectiveDeploy
capability: deployment-lifecycle/deploy-pipeline/selective-deploy
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/deploy
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 257 — Pipelines_SelectiveDeploy

## Operation

POST `/v1.0/myorg/pipelines/{pipelineId}/deploy` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation deploys a caller-chosen subset of items from the source stage of a Power BI deployment pipeline into the next stage. The caller identifies the source stage by its numeric order (Development is 0, Test is 1, Production is 2) and lists which dashboards, reports, dataflows, datamarts, and datasets — by their source item IDs — should move forward. Only the named items are deployed; anything else sitting in the source stage is left untouched.

The deployment can also run backward, from a later stage to an earlier one, when the caller sets `isBackwardDeployment` to true.

## What it returns or changes

The request is accepted with a 202 response carrying a PipelineOperation object: an operation id, its type (Deploy), status (NotStarted, Executing, Succeeded, or Failed), timestamps for when it was last updated and when execution started and ended, and the source and target stage orders. The accepted deployment is followed by PowerBI 260 (`Pipelines_GetPipelineOperation`), with the answer's `id` as its `operationId` and the same `pipelineId`: `NotStarted` and `Executing` mean it is still running, `Succeeded` that it finished and `Failed` that it did not. That read's answer is the result; there is no separate result to fetch. The deployment writes to the target stage's workspace, creating or overwriting the named Power BI items there.

Notable optional parameters: `newWorkspace` supplies the name and capacity needed when the target stage has no workspace assigned yet; `note` attaches a free-text description to the deployment; `options` (settable for the whole deployment or per item) controls behaviors such as whether creating or overwriting items in the target is allowed, whether a schema mismatch may purge target data, and whether paginated report ownership can be taken over; `updateAppSettings` controls whether the target workspace's org app is updated with the newly deployed items.

## Who can call it and at what scope

This operation is scoped to the specific deployment pipeline and its two workspaces, not tenant-wide. The user must be at least a contributor on both the source and target deployment workspaces. The required scope is Pipeline.Deploy.

## Limitations

Maximum 300 deployed items per request.
