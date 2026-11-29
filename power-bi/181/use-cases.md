---
plane: PowerBI
spotultra_id: "181"
operation_id: Datasets_GetRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/refreshSchedule
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 181 — Datasets_GetRefreshScheduleInGroup

## 1. Auditing scheduled refresh across a shared workspace

A workspace admin wants to confirm which import-mode datasets in a team workspace have scheduled refresh enabled, and on what cadence. Reading each dataset's schedule shows the `enabled` flag alongside its `days` and `times`.

## 2. Troubleshooting a stale shared report

Someone reports that a dashboard fed by a workspace dataset looks out of date. Before escalating, an admin reads the dataset's refresh schedule to check whether it's actually enabled and what time it's expected to run.

## 3. Confirming notification behavior for a service-principal-managed workspace

An automated process running as a service principal profile checks a workspace dataset's `notifyOption` to confirm the configured notification behavior matches expectations, since service principals only support `NoNotification`.
