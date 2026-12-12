---
plane: Fabric
spotultra_id: "860"
operation_id: BackgroundJobs_ListCustomLivePoolSchedules
capability: spark/environment/list-custom-live-pool-schedules
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/jobs/runCustomLivePool/schedules
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 860 — BackgroundJobs_ListCustomLivePoolSchedules

## 1. Finding a schedule to change

An engineer wants to move an environment's live pool warm-up from 07:00 to 06:30. They list the schedules with fabric/860, pick the `Daily` one, and send its new `configuration` with fabric/884.

## 2. Checking the schedule budget

Before adding another warm-up window with fabric/894, an owner lists the existing schedules with fabric/860 and counts them, removing unused ones with fabric/851 so the environment stays under 20.

## 3. Auditing pre-warming across environments

A capacity administrator finds each environment with fabric/243, pages through fabric/860 for each, and records every enabled schedule's type, times, time zone and `owner`.
