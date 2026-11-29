---
plane: PowerBI
spotultra_id: "175"
operation_id: Datasets_GetDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

## Use this when

- You want to see how often a DirectQuery or LiveConnection dataset in a specific team/group workspace is scheduled to have its cache refreshed.
- You need to confirm whether a DirectQuery dataset in a named workspace has its schedule set as a frequency or as specific days and times.
- You're troubleshooting stale-looking data on a DirectQuery/LiveConnection report shared from a workspace and want to check the current refresh cadence.
- You need the current `localTimeZoneId` a workspace DirectQuery dataset's schedule is interpreted in, before proposing a change.
- You're calling on behalf of a service principal profile and need to read a workspace dataset's DirectQuery refresh schedule as part of an automated check.
- You want to record or compare a workspace DirectQuery dataset's existing refresh cadence before deciding whether it needs updating.
