---
plane: PowerBI
spotultra_id: "181"
operation_id: Datasets_GetRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 181 — Datasets_GetRefreshScheduleInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads the current scheduled-refresh configuration for a standard, import-mode Power BI dataset that lives in a named group workspace. Import-mode datasets store their own copy of the source data, and this schedule is what controls when Power BI automatically re-imports that data.

The request path addresses the workspace explicitly through `groupId` before the dataset id, so it targets a dataset in a specific, named group/workspace — not the caller's own "My Workspace".

The schedule this call reads is distinct from the DirectQuery/LiveConnection-specific cache-refresh schedule: this one applies to the standard import-mode refresh mechanism.

## What it returns or changes

The response is a `RefreshSchedule` object: `days` (the days of the week the refresh runs), `times` (the `hh:mm` times of day it runs), `enabled` (whether the schedule is currently active), `localTimeZoneId` (the time zone the days/times are interpreted in), and `notifyOption` (`NoNotification` or `MailOnFailure`; service principals only support `NoNotification`). This is a read-only call: it changes no tenant state and takes no optional parameters beyond the workspace and dataset ids in the path.

## Who can call it and at what scope

Results are scoped to a single import-mode dataset that lives in the specific group/workspace identified by `groupId` — not the caller's own "My Workspace", and not a tenant-wide listing. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All. This call can also be made by a service principal profile.

## Limitations

None stated.
