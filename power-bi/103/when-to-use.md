---
plane: PowerBI
spotultra_id: "103"
operation_id: Datasets_UpdateDirectQueryRefreshSchedule
capability: semantic-models/dataset-refresh/update-direct-query-refresh-schedule
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

## Use this when

- You own a DirectQuery or LiveConnection dataset in your own "My Workspace" and want to change how often its cache refreshes.
- You want to switch a DirectQuery dataset's schedule from a fixed frequency (every N minutes) to specific days and times, or the other way around.
- You need to set a DirectQuery dataset to refresh every 15, 30, 60, 120, or 180 minutes instead of its current interval.
- You want the refresh to happen only on certain days of the week and, optionally, at specific times on those days.
- You need to correct the time zone (`localTimeZoneId`) a DirectQuery dataset's scheduled days and times are interpreted in.
