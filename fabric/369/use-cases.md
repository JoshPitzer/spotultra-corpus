---
plane: Fabric
spotultra_id: "369"
operation_id: JobScheduler_CancelItemJobInstance
capability: fabric-jobs/item-jobs/cancel-instance
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances/{jobInstanceId}/cancel
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 369 — JobScheduler_CancelItemJobInstance

## 1. Stopping a run that's stuck or taking too long

A data engineer notices a job run has been in progress far longer than usual and suspects it's stuck or processing the wrong volume of data. Cancelling that specific job instance stops it before it wastes further compute time.

## 2. Undoing an accidental trigger

Someone accidentally triggers an on-demand run of an item's job against production data when they meant to run it against a test copy. Cancelling the job instance immediately after noticing the mistake stops the run before it can cause more impact.

## 3. Freeing an item blocked by a long-running job

A newer, more urgent run of an item's job can't start because an older run is still occupying that item's job slot. Cancelling the older, stuck job instance clears the way for the urgent run to be started.
