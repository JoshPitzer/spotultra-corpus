---
plane: PowerBI
spotultra_id: "182"
operation_id: Datasets_UpdateRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

## Use this when

- You own a standard import-mode dataset published to a specific team/group workspace and want to change which days or times it refreshes on.
- You need to turn scheduled refresh on or off for a workspace dataset.
- You want to add more refresh times per day to a workspace dataset's schedule, within the time-slot limit your capacity allows.
- You need to change the notification behavior on a workspace dataset's scheduled refresh.
- You're automating schedule updates for workspace datasets using a service principal profile.
- You need to correct the time zone a workspace dataset's scheduled days and times are interpreted in.
