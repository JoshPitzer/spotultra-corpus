---
plane: PowerBI
spotultra_id: "263"
operation_id: Pipelines_AssignWorkspace
capability: deployment-lifecycle/pipeline-stages/assign-workspace
method: POST
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/assignWorkspace
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 263 — Pipelines_AssignWorkspace

## Spec source

`tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` — the operation located by `"x-spotultra-spotultra-id": "263"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/deployment-lifecycle/actions/pipeline-stages.json` (spec record)

"Assigns the specified workspace to the specified deployment pipeline stage." (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/assignWorkspace"]["post"].summary`)
Required Scope: "Pipeline.ReadWrite.All and Workspace.ReadWrite.All" (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/assignWorkspace"]["post"].description`)
Limitations: "The specified deployment pipeline stage isn't already assigned. You must be an admin of the specified workspace. The specified workspace isn't assigned to any other deployment pipeline. This operation will fail if there's an active deployment operation." (`paths["/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/assignWorkspace"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/pipelines/assign-workspace

Interface: `POST https://api.powerbi.com/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/assignWorkspace`, where `stageOrder` is the deployment pipeline stage order (Development = 0, Test = 1, Production = 2).
Request body: `workspaceId` (required, string, uuid) — the workspace ID.
Response: `200 OK` with no response body on success.

## Service behaviour — the workspace must be on dedicated capacity

Assigning a workspace whose `isOnDedicatedCapacity` is `false` to a pipeline stage is refused with
HTTP 400 and no `error.message` at all. Assigning a workspace whose `isOnDedicatedCapacity` is
`true`, with a `capacityId`, returns HTTP 200 with no content. The refusal does not depend on
stage occupancy: it occurs on a stage that carries no `workspaceId`, and for a workspace that
belongs to no deployment pipeline.

The pinned Microsoft Limitations recorded above require that the stage is not already assigned,
that the caller is an admin of the workspace, that the workspace is not assigned to any other
deployment pipeline, and that no deployment operation is active. **They do not state a
dedicated-capacity precondition.** Dedicated capacity is the service's behaviour and is not
attributed to Microsoft's documentation.

**The precondition is checkable before composing.** `isOnDedicatedCapacity` and `capacityId` are
returned by the workspace inventory read the caller uses to resolve the identifier, so an
ineligible candidate can be excluded without dispatching. Microsoft returns the refusal with no
message at all, so nothing in the response would explain it.

The claim is bounded to this operation.
