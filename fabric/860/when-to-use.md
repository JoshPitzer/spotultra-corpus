---
plane: Fabric
spotultra_id: "860"
operation_id: BackgroundJobs_ListCustomLivePoolSchedules
capability: spark/environment/list-custom-live-pool-schedules
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 860 — BackgroundJobs_ListCustomLivePoolSchedules

## Use this when

- I want to see which schedules warm an environment's custom live pool.
- I need the ID of a live pool schedule before reading, changing or deleting it.
- I want to check whether an environment is close to its limit of 20 live pool schedules.
- I am auditing which environments pre-warm Spark clusters, when, and who set the schedules up.
