---
plane: Fabric
spotultra_id: "370"
operation_id: JobScheduler_RunOnDemandItemJob
capability: fabric-jobs/item-jobs/run
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 370 — JobScheduler_RunOnDemandItemJob

## Use this when

- You need an item's job to run right now instead of waiting for its next scheduled time.
- You've fixed the cause of a previous failure and want to immediately retry the item's job.
- You want to run an item's job with custom, per-run parameters that differ from its normal scheduled execution.
- You're testing an item's job after making changes and want to trigger a single run to verify it works.
- An automation or orchestration tool needs to kick off an item's job as a step in a larger workflow, on demand rather than on a schedule.
