---
plane: PowerBI
spotultra_id: "102"
operation_id: Datasets_GetDirectQueryRefreshSchedule
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

## Operation

GET `/v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads the current cache-refresh schedule configured for a specific DirectQuery or LiveConnection dataset. Datasets built on DirectQuery or a Live Connection don't import and store their own copy of the data in the usual sense; instead they query the underlying source live, but Power BI can still keep a periodic cache refreshed on a schedule, and this call returns that schedule's current settings.

The dataset it targets is one that lives in the caller's own "My Workspace" rather than in a group workspace, because the request path addresses the dataset directly by id with no `groups/{groupId}` segment.

The schedule can be expressed one of two ways: either as a simple `frequency` (an interval in minutes between refreshes), or as a set of specific `days` of the week paired with `times` of day. These two representations are mutually exclusive ways the same schedule can be populated — a schedule set to a frequency reports empty `days` and `times`, and vice versa.

## What it returns or changes

The response is a `DirectQueryRefreshSchedule` object with four fields: `frequency` (the interval in minutes — one of 15, 30, 60, 120, or 180 — if the schedule is frequency-based), `days` (the days of the week the refresh runs, if day/time-based), `times` (the `hh:mm` times of day the refresh runs), and `localTimeZoneId` (the time zone the days/times are interpreted in). This is a read-only call: it changes no tenant state and takes no optional parameters beyond the dataset id in the path.

## Who can call it and at what scope

Results are scoped to a single DirectQuery or LiveConnection dataset that lives in the caller's own "My Workspace" — not to a dataset in a specific group/workspace, and not a tenant-wide listing. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All. No additional dataset-ownership requirement is stated for this read call.

## Limitations

None stated beyond the required scope.
