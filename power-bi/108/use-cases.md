---
plane: PowerBI
spotultra_id: "108"
operation_id: Datasets_GetRefreshSchedule
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 108 — Datasets_GetRefreshSchedule

## 1. Confirming a scheduled refresh is actually enabled

A report owner suspects their import-mode dataset's data hasn't updated in a while. Reading the dataset's refresh schedule shows the `enabled` flag, immediately confirming whether the scheduled refresh is turned on or off.

## 2. Checking the current refresh days and times before adjusting them

Before changing when a My-Workspace dataset refreshes, the owner first reads the existing schedule to see the current `days`, `times`, and `localTimeZoneId`, so any update starts from an accurate baseline.

## 3. Verifying the notification setting on a scheduled refresh

An owner wants to know whether they'll be emailed if a scheduled refresh fails. Reading the schedule's `notifyOption` shows whether it's set to `NoNotification` or `MailOnFailure`.
