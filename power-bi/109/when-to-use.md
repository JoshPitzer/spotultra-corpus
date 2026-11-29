---
plane: PowerBI
spotultra_id: "109"
operation_id: Datasets_UpdateRefreshSchedule
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 109 — Datasets_UpdateRefreshSchedule

## Use this when

- You own a standard import-mode dataset in your own "My Workspace" and want to change which days or times it automatically refreshes on.
- You need to turn scheduled refresh on or off for a My-Workspace dataset.
- You want to add more refresh times per day to a My-Workspace dataset's schedule, within the time-slot limit your capacity allows.
- You need to change the notification behavior on a My-Workspace dataset's scheduled refresh, such as switching to be emailed on failure.
- You need to correct the time zone a My-Workspace dataset's scheduled days and times are interpreted in.
