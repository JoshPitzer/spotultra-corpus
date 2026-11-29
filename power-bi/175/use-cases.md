---
plane: PowerBI
spotultra_id: "175"
operation_id: Datasets_GetDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 175 — Datasets_GetDirectQueryRefreshScheduleInGroup

## 1. Checking why a shared DirectQuery report seems out of date

A report built on a DirectQuery dataset published to a team workspace seems to lag behind the source system. Before assuming something is broken, a workspace admin reads the dataset's current cache-refresh schedule to see how often it's actually configured to refresh.

## 2. Auditing refresh cadence across workspace datasets

Someone administering a group workspace wants to confirm all its DirectQuery/LiveConnection datasets are refreshing on an acceptable cadence. Reading each dataset's schedule shows its current `frequency`, or its `days` and `times`, without needing to open Power BI Desktop or the portal.

## 3. Automating a schedule check with a service principal

An automated process running as a service principal profile needs to confirm a workspace DirectQuery dataset's current refresh interval before deciding whether to recommend a change, without any interactive user session.
