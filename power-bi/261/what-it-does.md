---
plane: PowerBI
spotultra_id: "261"
operation_id: Pipelines_GetPipelineStages
capability: deployment-lifecycle/pipeline-stages/list
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 261 — Pipelines_GetPipelineStages

## Operation

GET `/v1.0/myorg/pipelines/{pipelineId}/stages` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the stages that make up a Power BI deployment pipeline, identified by the pipeline's ID. A deployment pipeline is built from an ordered sequence of stages — typically development, test, and production — and this call retrieves all of them for one pipeline in a single request.

Each stage returned includes its order in the pipeline and, when a workspace is currently assigned to that stage, the workspace's ID and, if the caller has access to it, its name. A stage with no workspace simply omits those fields, so this call also shows which stages still need a workspace.

## What it returns or changes

The response is an OData-wrapped collection of stage objects, each with `order` (the stage's position, starting from zero) and, when applicable, `workspaceId` and `workspaceName`.

## Who can call it and at what scope

The required scope is Pipeline.ReadWrite.All or Pipeline.Read.All. The call is scoped to the single deployment pipeline named in the request — it returns that pipeline's stages, not stages across the tenant.

## Limitations

None stated.
