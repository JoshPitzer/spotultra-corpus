---
plane: PowerBI
spotultra_id: "103"
operation_id: Datasets_UpdateDirectQueryRefreshSchedule
capability: semantic-models/dataset-refresh/update-direct-query-refresh-schedule
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 103 — Datasets_UpdateDirectQueryRefreshSchedule

## 1. Slowing down an overly frequent DirectQuery cache refresh

The owner of a DirectQuery dataset in their own "My Workspace" notices the cache is refreshing more often than needed, putting unnecessary load on the source system. They update the schedule to a longer frequency, such as every 60 minutes instead of every 15.

## 2. Switching from a fixed interval to specific days and times

An owner wants their DirectQuery dataset's cache to refresh only on business days at set times rather than continuously at a fixed interval. Setting `days` and `times` on the schedule replaces the existing frequency-based setting.

## 3. Correcting the time zone a schedule runs in

After noticing a DirectQuery dataset's scheduled refresh times are landing at the wrong local hour, the owner updates the schedule's `localTimeZoneId` so the configured `times` are interpreted correctly going forward.
