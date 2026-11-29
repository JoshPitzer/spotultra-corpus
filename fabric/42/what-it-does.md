---
plane: Fabric
spotultra_id: "42"
operation_id: DeploymentPipelines_ListDeploymentPipelineStageItems
capability: deployment-lifecycle/pipeline-stages/list-items
method: GET
path: /v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 42 — DeploymentPipelines_ListDeploymentPipelineStageItems

## Operation

GET `/v1/deploymentPipelines/{deploymentPipelineId}/stages/{stageId}/items` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the Fabric items — such as reports, semantic models, lakehouses, notebooks, warehouses, and the many other supported Fabric item types — that live in the workspace assigned to one specific stage of a deployment pipeline. It's a window into the actual content sitting in that stage right now, not the stage's own metadata.

For each item it reports the item's ID, display name, and type. When the caller has at least contributor access to the source stage's workspace, it also reports the item's `sourceItemId`, showing which item upstream will update this one on the next deployment; when the caller has contributor access to the target stage's workspace, it reports `targetItemId`, showing which downstream item this one will update. It also reports each item's last deployment time.

## What it returns or changes

The response is a collection of item objects for the stage's assigned workspace, each with: `itemId`, `itemType`, `itemDisplayName`, and, when applicable, `sourceItemId`, `targetItemId`, and `lastDeploymentTime`. An optional `continuationToken` query parameter lets the caller request the next page of results.

## Who can call it and at what scope

The caller must hold an admin role on the deployment pipeline, and must be at least a workspace contributor on the workspace assigned to the specified stage; the required delegated scope is Pipeline.Read.All or Pipeline.ReadWrite.All. The call is scoped to the single named stage's assigned workspace — it does not return items from other stages or other pipelines. Both user identities and service principal / managed identities are supported.

## Limitations

None stated beyond the rate limit: a `429 Too Many Requests` response is possible, with a `Retry-After` header indicating how long to wait before retrying.
