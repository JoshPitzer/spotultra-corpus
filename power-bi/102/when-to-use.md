---
plane: PowerBI
spotultra_id: "102"
operation_id: Datasets_GetDirectQueryRefreshSchedule
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

## Use this when

- You want to see how often a DirectQuery or LiveConnection dataset in your own "My Workspace" is scheduled to have its cache refreshed.
- You need to confirm whether a DirectQuery dataset's schedule is set as a simple frequency (every N minutes) or as specific days and times.
- You're troubleshooting stale-looking data on a DirectQuery/LiveConnection report and want to check the current cache-refresh interval before assuming it's misconfigured.
- You need the current `localTimeZoneId` a DirectQuery dataset's schedule is interpreted in, before deciding whether to change the days or times.
- You want to record or compare a DirectQuery dataset's existing refresh cadence before deciding whether it needs updating.
