---
plane: Fabric
spotultra_id: "371"
operation_id: JobScheduler_ListItemSchedules
capability: fabric-items/job-schedules/list
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 371 — JobScheduler_ListItemSchedules

## 1. Reviewing refresh schedules before a change window

A workspace owner is planning a maintenance window and wants to know every scheduled refresh currently configured on a semantic model so nothing runs unexpectedly during the change. Listing the item's schedules shows each one's timing, recurrence, and enabled state at a glance.

## 2. Auditing who set up a recurring job

A team lead notices a pipeline running at odd hours and wants to know which schedules are attached to it and who owns them. Listing the schedules for that item's job type surfaces each schedule's owner and creation time, making it clear who to follow up with.

## 3. Confirming a schedule exists before troubleshooting a missed run

A support engineer is told a scheduled refresh didn't run and needs to confirm the schedule is actually enabled and correctly configured. Listing the item's schedules shows the enabled flag and recurrence configuration for every schedule on that item, so the engineer can spot a disabled or misconfigured one.
