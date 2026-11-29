---
plane: Fabric
spotultra_id: "369"
operation_id: JobScheduler_CancelItemJobInstance
capability: fabric-jobs/item-jobs/cancel-instance
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 369 — JobScheduler_CancelItemJobInstance

## Use this when

- A job run is taking far longer than expected and you need to stop it before it consumes more resources.
- You triggered a run by mistake and want to stop it before it completes.
- A long-running job is blocking a more urgent run of the same item and needs to be stopped so the item is free again.
- You discover a job was started with the wrong parameters or against the wrong data and need to halt it immediately.
- An automated pipeline needs to abort an in-progress job instance as part of an error-handling or rollback step.
