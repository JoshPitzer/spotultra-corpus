---
plane: Fabric
spotultra_id: "375"
operation_id: JobScheduler_UpdateItemSchedule
capability: fabric-items/job-schedules/update
method: PATCH
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules/{scheduleId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 375 — JobScheduler_UpdateItemSchedule

## 1. Moving a refresh to a new time

A team decides a semantic model's nightly refresh should run two hours later to align with an upstream data load finishing sooner. Updating the existing schedule's start time changes when it runs without disturbing anything else about it.

## 2. Temporarily pausing a scheduled job

A pipeline schedule needs to stop running during a maintenance period but should resume with the same settings afterward. Updating the schedule to set `enabled` to false pauses it in place, ready to be turned back on later.

## 3. Switching a schedule's recurrence pattern

A report currently refreshes daily, but the team decides weekly is sufficient. Updating the existing schedule's configuration to a Weekly pattern with chosen weekdays replaces the daily recurrence without creating a second schedule.
