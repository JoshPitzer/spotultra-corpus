---
plane: PowerBI
spotultra_id: "102"
operation_id: Datasets_GetDirectQueryRefreshSchedule
capability: semantic-models/dataset-refresh/get-direct-query-refresh-schedule
method: GET
path: /v1.0/myorg/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 102 — Datasets_GetDirectQueryRefreshSchedule

## 1. Checking why a DirectQuery report seems out of date

A report built on a DirectQuery dataset in the owner's own "My Workspace" seems to lag behind the source system. Before assuming something is broken, the owner reads the dataset's current cache-refresh schedule to see how often — every 15, 30, 60, 120, or 180 minutes — it's actually configured to refresh.

## 2. Confirming a schedule change took effect

After changing a DirectQuery dataset's refresh cadence, the owner wants to confirm the update stuck. Reading the schedule back shows the current `frequency`, or the current `days` and `times`, exactly as Power BI now has them stored.

## 3. Recording the current cadence before changing it

Before switching a DirectQuery dataset from a fixed frequency to specific days and times (or vice versa), the owner first reads the existing schedule so they know exactly what's in place and what time zone (`localTimeZoneId`) it's interpreted in.
