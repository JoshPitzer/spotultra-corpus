---
plane: PowerBI
spotultra_id: "108"
operation_id: Datasets_GetRefreshSchedule
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 108 — Datasets_GetRefreshSchedule

## Operation

GET `/v1.0/myorg/datasets/{datasetId}/refreshSchedule` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads the current scheduled-refresh configuration for a standard, import-mode Power BI dataset that lives in the caller's own "My Workspace". Import-mode datasets store their own copy of the source data, and this schedule is what controls when Power BI automatically re-imports that data.

The dataset it targets is one that lives in the caller's own "My Workspace" rather than a group workspace, because the request path addresses the dataset directly with no `groups/{groupId}` segment.

The schedule this call reads is distinct from the DirectQuery/LiveConnection-specific cache-refresh schedule: this one applies to the standard import-mode refresh mechanism and carries its own set of fields, including whether the schedule is currently enabled and what notification behavior applies on completion.

## What it returns or changes

The response is a `RefreshSchedule` object: `days` (the days of the week the refresh runs), `times` (the `hh:mm` times of day it runs), `enabled` (whether the schedule is currently active), `localTimeZoneId` (the time zone the days/times are interpreted in), and `notifyOption` (`NoNotification` or `MailOnFailure` — the notification behavior on a scheduled refresh's completion; service principals only support `NoNotification`). This is a read-only call: it changes no tenant state and takes no optional parameters beyond the dataset id in the path.

## Who can call it and at what scope

Results are scoped to a single import-mode dataset that lives in the caller's own "My Workspace" — not to a dataset in a specific group/workspace, and not a tenant-wide listing. The caller needs the delegated scope Dataset.ReadWrite.All or Dataset.Read.All. No dataset-ownership requirement is stated for this read call.

## Limitations

None stated.
