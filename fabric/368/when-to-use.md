---
plane: Fabric
spotultra_id: "368"
operation_id: JobScheduler_GetItemJobInstance
capability: fabric-jobs/item-jobs/get-instance
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 368 — JobScheduler_GetItemJobInstance

## Use this when

- You've just triggered a job run and have its instance ID, and want to check whether it's still in progress or has finished.
- You need the current status, start time, and end time of one specific, already-identified job run.
- You want to poll a known job instance repeatedly until it reports a terminal status such as completed, failed, or cancelled.
- You need the exact failure reason for one particular job run whose ID you already have.
- A workflow or automation tool needs to check the state of a job it started, using the instance ID returned when the job was triggered.
