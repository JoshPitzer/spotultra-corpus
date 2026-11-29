---
plane: Fabric
spotultra_id: "327"
operation_id: BackgroundJobs_RunOnDemandRefreshGraph
capability: fabric-jobs/background-jobs/run-graph-refresh
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

## 1. Refresh a graph model after an upstream data load

A data engineer has just finished loading new source data that a graph model depends on, and doesn't want to wait for the next scheduled refresh. They call this operation to trigger the RefreshGraph job immediately, so the graph model reflects the new data right away.

## 2. Kick off a graph refresh from a script or automation

A team automates its data pipeline and wants the graph model to be refreshed as one step in that automation, right after the pipeline that feeds it finishes. This operation lets the automation start the refresh on demand rather than relying on a fixed schedule.

## 3. Force a rebuild while validating a new graph model

Someone has just changed the definition or relationships in a graph model and wants to see the effect immediately, rather than waiting for the next scheduled run. Triggering this operation forces a fresh on-demand refresh so they can validate the change right away.
