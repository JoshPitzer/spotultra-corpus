---
plane: PowerBI
spotultra_id: "262"
operation_id: Pipelines_GetPipelineStageArtifacts
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 262 — Pipelines_GetPipelineStageArtifacts

## Operation

GET `/v1.0/myorg/pipelines/{pipelineId}/stages/{stageOrder}/artifacts` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the Power BI items — dashboards, dataflows, datamarts, datasets, and reports — that live in the workspace assigned to one specific stage of a deployment pipeline. The stage is identified by its order in the pipeline (Development is 0, Test is 1, Production is 2). It's a window into the actual content sitting in that stage right now, not the stage's own metadata.

For each item it reports the item's ID and display name. When the caller has at least contributor access to the source stage's workspace, it also reports the item's `sourceArtifactId`, showing which item upstream will update this one on the next deployment; when the caller has contributor access to the target stage's workspace, it reports `targetArtifactId`, showing which downstream item this one will update. It also reports each item's last deployment time.

## What it returns or changes

The response is a `PipelineStageArtifacts` object grouping items into `dashboards`, `dataflows`, `datamarts`, `datasets`, and `reports` collections, each item carrying an ID, display name, and, when applicable, `sourceArtifactId`, `targetArtifactId`, and `lastDeploymentTime`.

## Who can call it and at what scope

The caller must be at least a contributor on the workspace assigned to the specified stage; the required scope is Pipeline.ReadWrite.All or Pipeline.Read.All. The call is scoped to the single named stage's assigned workspace — it does not return items from other stages or other pipelines.

## Limitations

None stated.
