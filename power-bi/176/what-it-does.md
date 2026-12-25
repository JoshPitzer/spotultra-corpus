---
plane: PowerBI
spotultra_id: "176"
operation_id: Datasets_UpdateDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-direct-query-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation changes the cache-refresh schedule for a specific DirectQuery or LiveConnection dataset that lives in a named group workspace. DirectQuery and Live Connection datasets query the underlying source live, but Power BI still keeps a periodic cache on a schedule, and this call is how that schedule gets set or changed for a dataset addressed through `groups/{groupId}`.

A request must express the new schedule one of two mutually exclusive ways: as a set of `days` (optionally paired with specific `times`), or as a single `frequency` (an interval in minutes). If only days are given with no times, Power BI applies a default single time per day. Setting `frequency` automatically overwrites any existing days/times setting.

## What it returns or changes

This is a write: it replaces the DirectQuery/LiveConnection refresh schedule stored for the workspace dataset. The request body is a `DirectQueryRefreshScheduleRequest` wrapping a `value` object of type `DirectQueryRefreshSchedule`, which can set `frequency` (one of 15, 30, 60, 120, or 180 minutes), `days` (days of the week), `times` (`hh:mm` times of day), and `localTimeZoneId`. A successful call returns 200 OK with no response body.

## Who can call it and at what scope

The change is scoped to a single DirectQuery or LiveConnection dataset in the specific group/workspace identified by `groupId` — not the caller's own "My Workspace". The caller must be the dataset owner and needs the delegated scope Dataset.ReadWrite.All. This call can also be made by a service principal profile.

## Limitations

A request must contain either a set of days/times or a frequency, not both; days without times default to one time per day; times are on the full or half hour; setting a frequency overwrites any days/times setting. No rate limit or capacity-tier limitation is stated for this operation.
