---
plane: Fabric
spotultra_id: "369"
operation_id: JobScheduler_CancelItemJobInstance
capability: fabric-jobs/item-jobs/cancel-instance
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 369 — JobScheduler_CancelItemJobInstance

## Commonly confused with

### Fabric 367 — JobScheduler_ListItemJobInstances

This sibling reads the item's job run history; it does not stop any run.

Choose Fabric 367 when: the goal is to review the item's run history, including runs that already finished.
Choose this operation when: the goal is to stop a run that is currently in progress right now.

### Fabric 368 — JobScheduler_GetItemJobInstance

This sibling reads the current state of one job instance without changing it.

Choose Fabric 368 when: the goal is to check a job instance's status, not stop it.
Choose this operation when: the goal is to actively stop a job instance that is still running.

### Fabric 370 — JobScheduler_RunOnDemandItemJob

This sibling starts a new job run for the item; it does the opposite of stopping one.

Choose Fabric 370 when: the goal is to trigger a new run of the item's job.
Choose this operation when: the goal is to stop an existing run that is already in progress.
