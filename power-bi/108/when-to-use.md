---
plane: PowerBI
spotultra_id: "108"
operation_id: Datasets_GetRefreshSchedule
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 108 — Datasets_GetRefreshSchedule

## Use this when

- You want to see the scheduled-refresh configuration for a standard import-mode dataset in your own "My Workspace".
- You need to confirm whether a My-Workspace dataset's scheduled refresh is currently enabled or disabled.
- You need to know which days and times a My-Workspace dataset is currently set to refresh on.
- You want to check what notification option (no notification, or mail on failure) is currently set for a My-Workspace dataset's scheduled refresh.
- You need the current `localTimeZoneId` a My-Workspace dataset's refresh times are interpreted in, before deciding whether to change them.
- You want to record a My-Workspace dataset's existing refresh schedule before deciding whether it needs updating.
