---
plane: Fabric
spotultra_id: "851"
operation_id: BackgroundJobs_DeleteCustomLivePoolSchedule
capability: spark/environment/delete-custom-live-pool-schedule
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 851 — BackgroundJobs_DeleteCustomLivePoolSchedule

## Commonly confused with

### Fabric 884 — BackgroundJobs_UpdateCustomLivePoolSchedule

fabric/884 changes a live pool schedule and can disable it with `enabled` set to false while keeping it; this operation removes the schedule entirely.

Choose Fabric 884 when: the schedule should stay on the environment but be paused or retimed.

### Fabric 373 — JobScheduler_DeleteItemSchedule

fabric/373 is the generic job scheduler delete for any item and job type named in the path; this operation is the environment route for the `runCustomLivePool` job.

Choose Fabric 373 when: you are working with a generic item ID and job type rather than the environment routes.

### Fabric 418 — BackgroundJobs_DeleteRefreshMaterializedLakeViewsSchedule

fabric/418 deletes a lakehouse schedule that refreshes materialized lake views, not an environment's live pool schedule.

Choose Fabric 418 when: the schedule belongs to a lakehouse's materialized lake view refresh.

### Fabric 245 — Items_DeleteEnvironment

fabric/245 deletes the whole environment item; this operation only removes one live pool schedule and leaves the environment in place.

Choose Fabric 245 when: the environment itself should be deleted.

### Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

fabric/599 deletes a Spark custom pool definition from a workspace; this operation deletes a schedule that warms an environment's live pool.

Choose Fabric 599 when: you want to remove a workspace Spark pool, not a schedule.
