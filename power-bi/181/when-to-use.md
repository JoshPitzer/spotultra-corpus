---
plane: PowerBI
spotultra_id: "181"
operation_id: Datasets_GetRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 181 — Datasets_GetRefreshScheduleInGroup

## Use this when

- You want to see the scheduled-refresh configuration for a standard import-mode dataset published to a specific team/group workspace.
- You need to confirm whether a workspace dataset's scheduled refresh is currently enabled or disabled.
- You need to know which days and times a workspace dataset is currently set to refresh on.
- You want to check what notification option is currently set for a workspace dataset's scheduled refresh.
- You're calling on behalf of a service principal profile and need to read a workspace dataset's refresh schedule as part of an automated check.
- You want to record a workspace dataset's existing refresh schedule before deciding whether it needs updating.
