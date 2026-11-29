---
plane: Fabric
spotultra_id: "370"
operation_id: JobScheduler_RunOnDemandItemJob
capability: fabric-jobs/item-jobs/run
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/instances
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 370 — JobScheduler_RunOnDemandItemJob

## Commonly confused with

### Fabric 367 — JobScheduler_ListItemJobInstances

This sibling reads the item's existing job run history; it does not start any new run.

Choose Fabric 367 when: the goal is to review runs that already happened.
Choose this operation when: the goal is to start a brand-new run of the item's job right now.

### Fabric 368 — JobScheduler_GetItemJobInstance

This sibling reads the current state of one already-started job instance; it does not start a new one.

Choose Fabric 368 when: the goal is to check the status of a run that has already been triggered.
Choose this operation when: the goal is to trigger a new run in the first place.

### Fabric 369 — JobScheduler_CancelItemJobInstance

This sibling stops an existing, in-progress job instance rather than starting a new one.

Choose Fabric 369 when: the goal is to stop a run that is currently in progress.
Choose this operation when: the goal is to start a new, on-demand run of the item's job.
