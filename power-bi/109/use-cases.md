---
plane: PowerBI
spotultra_id: "109"
operation_id: Datasets_UpdateRefreshSchedule
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 109 — Datasets_UpdateRefreshSchedule

## 1. Turning on daily refresh for a new dataset

After publishing a new import-mode dataset to their own "My Workspace", an owner sets its schedule to refresh once a day at a chosen time, enabling automatic refresh for the first time.

## 2. Disabling a schedule before decommissioning a dataset

An owner retiring a dataset wants to stop it from continuing to refresh automatically. Sending an update with only `enabled: false` turns off the schedule without touching any other setting.

## 3. Switching to failure-only email notifications

An owner who's been getting refresh emails they don't need updates the schedule's `notifyOption` to `MailOnFailure`, so they're only notified when a refresh actually fails.
