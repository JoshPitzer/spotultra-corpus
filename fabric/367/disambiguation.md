---
plane: Fabric
spotultra_id: "367"
operation_id: JobScheduler_ListItemJobInstances
capability: fabric-jobs/item-jobs/list-instances
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 367 — JobScheduler_ListItemJobInstances

## Commonly confused with

### Fabric 368 — JobScheduler_GetItemJobInstance

This sibling retrieves the details of one specific, already-identified job run instance by its ID, rather than the full run history.

Choose Fabric 368 when: the specific job instance ID is already known and only its current details are needed.
Choose this operation when: the goal is to see the item's run history across multiple job instances, not just one already-identified run.

### Fabric 369 — JobScheduler_CancelItemJobInstance

This sibling stops one specific, still-running job instance by its ID; it does not return the run history.

Choose Fabric 369 when: the goal is to stop a job instance that is currently in progress.
Choose this operation when: the goal is to review the item's job run history, not to stop a run.

### Fabric 370 — JobScheduler_RunOnDemandItemJob

This sibling starts a new job run for the item; it does not return existing run history.

Choose Fabric 370 when: the goal is to trigger a new, immediate run of the item's job.
Choose this operation when: the goal is to see the item's existing job run history, not to start a new run.
