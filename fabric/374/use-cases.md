---
plane: Fabric
spotultra_id: "374"
operation_id: JobScheduler_GetItemSchedule
capability: fabric-items/job-schedules/get
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 374 — JobScheduler_GetItemSchedule

## 1. Verifying a schedule right after creating it

After setting up a new recurring refresh, an analyst wants to confirm the schedule was saved with the correct time zone and recurrence. Getting the schedule by its id returns the exact configuration that was stored.

## 2. Checking whether a known schedule is enabled

A support engineer investigating a missed job run already has the schedule id from a ticket and wants to see if it's currently enabled. Getting that specific schedule shows its `enabled` flag directly.

## 3. Reviewing the execution data attached to a schedule

A data engineer needs to know exactly what fixed execution data a particular schedule passes to its job before troubleshooting unexpected output. Getting the schedule by its id returns its `executionData` alongside the rest of its configuration.
