---
plane: PowerBI
spotultra_id: "175"
operation_id: Datasets_GetDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads the current cache-refresh schedule configured for a specific DirectQuery or LiveConnection dataset that lives in a named group workspace. DirectQuery and Live Connection datasets query the underlying source live rather than importing a full copy of the data, but Power BI can still keep a periodic cache refreshed on a schedule, and this call returns that schedule's current settings.

The request path addresses the workspace explicitly through `groupId` before the dataset id, so it targets a dataset in a specific, named group/workspace — not the caller's own "My Workspace".

The schedule can be expressed one of two ways: either as a simple `frequency` (an interval in minutes between refreshes), or as a set of specific `days` of the week paired with `times` of day. These two representations are mutually exclusive ways the same schedule can be populated.

## What it returns or changes

The response is a `DirectQueryRefreshSchedule` object with four fields: `frequency` (the interval in minutes — one of 15, 30, 60, 120, or 180 — if frequency-based), `days` (the days of the week the refresh runs, if day/time-based), `times` (the `hh:mm` times of day it runs), and `localTimeZoneId` (the time zone the days/times are interpreted in). This is a read-only call: it changes no tenant state and takes no optional parameters beyond the workspace and dataset ids in the path.

## Who can call it and at what scope

Results are scoped to a single DirectQuery or LiveConnection dataset that lives in the specific group/workspace identified by `groupId` — not the caller's own "My Workspace", and not a tenant-wide listing. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All. This call can also be made by a service principal profile.

## Limitations

None stated beyond the required scope.
