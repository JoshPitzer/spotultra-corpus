---
plane: Fabric
spotultra_id: "373"
operation_id: JobScheduler_DeleteItemSchedule
capability: fabric-items/job-schedules/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 373 — JobScheduler_DeleteItemSchedule

## 1. Retiring an outdated refresh schedule

A semantic model's nightly refresh is no longer needed after a business process changed, and the analyst wants to stop it running. Deleting that specific schedule by its id ends the recurring refresh permanently.

## 2. Removing a schedule created by mistake

A pipeline schedule was accidentally created with the wrong recurrence and needs to be undone before it triggers an unwanted run. Deleting the schedule removes it before it can execute again.

## 3. Clearing schedules before hitting the per-item limit

An item is approaching its maximum of 20 schedules, and an engineer wants to remove ones that are no longer relevant to make room for a new schedule. Deleting the unneeded schedules by their ids frees up capacity.
