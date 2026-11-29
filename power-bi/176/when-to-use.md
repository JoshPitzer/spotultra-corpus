---
plane: PowerBI
spotultra_id: "176"
operation_id: Datasets_UpdateDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-direct-query-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

## Use this when

- You own a DirectQuery or LiveConnection dataset published to a specific team/group workspace and want to change how often its cache refreshes.
- You want to switch a workspace DirectQuery dataset's schedule from a fixed frequency to specific days and times, or the other way around.
- You need to set a workspace DirectQuery dataset to refresh every 15, 30, 60, 120, or 180 minutes instead of its current interval.
- You want a workspace DirectQuery dataset to refresh only on certain days of the week, optionally at specific times.
- You're automating schedule updates for workspace DirectQuery datasets using a service principal profile.
- You need to correct the time zone a workspace DirectQuery dataset's scheduled days and times are interpreted in.
