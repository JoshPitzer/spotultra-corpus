---
plane: PowerBI
spotultra_id: "109"
operation_id: Datasets_UpdateRefreshSchedule
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 109 — Datasets_UpdateRefreshSchedule

## Operation

PATCH `/v1.0/myorg/datasets/{datasetId}/refreshSchedule` — PowerBI plane, `api.powerbi.com`.

## What it does

Changes the standard refresh schedule of the import-mode model identified by dataset ID. Independent live verification used a request that only disabled its schedule. The individual route omits a workspace parameter. Although the published description refers to My Workspace, an independent actual write also succeeded for a resource whose named-workspace ownership was verified separately. Caller permissions still apply; this does not establish arbitrary cross-workspace access.

## What it returns or changes

This is a write: it replaces the specified fields of the standard refresh schedule stored for the dataset. The request body is a `RefreshScheduleRequest` wrapping a `value` object of type `RefreshSchedule`, which can set `days`, `times`, `enabled`, `localTimeZoneId`, and `notifyOption` (`NoNotification` or `MailOnFailure`). A successful call returns 200 OK with no response body — the caller must call the corresponding read operation to confirm the change.

## Who can call it and at what scope

Requires `Dataset.ReadWrite.All` and the necessary access to the selected resources. The caller must own the model. The verified individual write accepted an accessible named-workspace resource. Use PowerBI 182 when the request should address the resource with an explicit workspace ID.

## Limitations

The limit on the number of time slots allowed per day depends on whether the dataset is on a Premium or Shared capacity. A request that disables the schedule should contain no other changes; at least one day must be specified; unspecified times default to one time per day. Times are on the full or half hour.

On a schedule that is off, new days and times without `enabled` are accepted, but a later read still shows the old times. To set them, send `enabled` true with them.
