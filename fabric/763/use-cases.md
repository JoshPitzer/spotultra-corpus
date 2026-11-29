---
plane: Fabric
spotultra_id: "763"
operation_id: BackgroundJobs_ListExecuteSchedules
capability: data-factory/copy-job/list-execute-schedules
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 763 — BackgroundJobs_ListExecuteSchedules

## 1. Finding a schedule to change

An owner lists the copy job's schedules with fabric/763, picks the daily one, and moves its run time with fabric/798.

## 2. Cleaning up disabled schedules

A team lists schedules with fabric/763, finds the ones with `enabled` set to false, and removes them with fabric/736.

## 3. Documenting a copy job's timing

Before handing a copy job to another team, an engineer lists its schedules with fabric/763 and reads each one in full with fabric/764 to record the time zone and owner.
