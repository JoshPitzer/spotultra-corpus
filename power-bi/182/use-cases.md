---
plane: PowerBI
spotultra_id: "182"
operation_id: Datasets_UpdateRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 182 — Datasets_UpdateRefreshScheduleInGroup

## 1. Setting up scheduled refresh for a newly published workspace dataset

After publishing an import-mode dataset to a team workspace, an owner sets its schedule to refresh at a chosen daily time, turning on automatic refresh for the first time.

## 2. Disabling a workspace dataset's schedule during maintenance

Before performing maintenance on a data source, an admin disables a workspace dataset's scheduled refresh by sending an update with only `enabled: false`, so refreshes don't run against a source that's temporarily unavailable.

## 3. Standardizing notification settings across workspace datasets via automation

A governance process running under a service principal profile updates several workspace datasets' `notifyOption` to `MailOnFailure`, aligning them with a new alerting policy without a signed-in user.
