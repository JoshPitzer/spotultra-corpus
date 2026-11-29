---
plane: Fabric
spotultra_id: "327"
operation_id: BackgroundJobs_RunOnDemandRefreshGraph
capability: fabric-jobs/background-jobs/run-graph-refresh
method: POST
path: /v1/workspaces/{workspaceId}/graphModels/{graphModelId}/jobs/refreshGraph/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 327 — BackgroundJobs_RunOnDemandRefreshGraph

## Use this when

- You want to refresh a graph model right now instead of waiting for its next scheduled refresh.
- Source data feeding a graph model has changed and you want the graph to reflect it immediately.
- You need to kick off a graph model refresh from an automation or script rather than through the Fabric UI.
- You want to trigger the refresh and then track its progress and completion as a background job.
- You're testing or validating a new or updated graph model and want to force a fresh build of its graph data on demand.
