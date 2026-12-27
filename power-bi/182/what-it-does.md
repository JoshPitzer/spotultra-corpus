---
plane: PowerBI
spotultra_id: "182"
operation_id: Datasets_UpdateRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the scheduled-refresh configuration for a standard, import-mode Power BI dataset that lives in a named group workspace. Import-mode datasets store their own copy of the source data, and this schedule controls when Power BI automatically re-imports that data for a dataset addressed through `groups/{groupId}`.

A request can change any combination of the schedule's fields: which days it runs on, what times on those days, whether it's enabled at all, the time zone the days/times are interpreted in, and the notification behavior. At least one day must be specified when setting days; if no times are given, Power BI applies a single default time per day. A request meant only to disable the schedule should contain no other changes.

## What it returns or changes

This is a write: it replaces the specified fields of the standard refresh schedule stored for the workspace dataset. The request body is a `RefreshScheduleRequest` wrapping a `value` object of type `RefreshSchedule`, which can set `days`, `times`, `enabled`, `localTimeZoneId`, and `notifyOption` (`NoNotification` or `MailOnFailure`). A successful call returns 200 OK with no response body.

## Who can call it and at what scope

The change is scoped to a single import-mode dataset in the specific group/workspace identified by `groupId` — not the caller's own "My Workspace". The caller must be the dataset owner and needs the delegated scope Dataset.ReadWrite.All. This call can also be made by a service principal profile.

## Limitations

The limit on the number of time slots allowed per day depends on whether the dataset is on a Premium or Shared capacity. A request that disables the schedule should contain no other changes; at least one day must be specified; unspecified times default to one time per day. Times are on the full or half hour.

On a schedule that is off, new days and times without `enabled` are accepted, but a later read still shows the old times (seen on power-bi/109). To set them, send `enabled` true with them.
