---
plane: PowerBI
spotultra_id: "176"
operation_id: Datasets_UpdateDirectQueryRefreshScheduleInGroup
capability: semantic-models/dataset-refresh/update-direct-query-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/directQueryRefreshSchedule
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 176 — Datasets_UpdateDirectQueryRefreshScheduleInGroup

## 1. Reducing load from a workspace DirectQuery dataset

A workspace admin notices a shared DirectQuery dataset's cache is refreshing every 15 minutes and putting unnecessary load on the source system. They update the schedule to a longer frequency, such as every 60 minutes.

## 2. Standardizing schedules across workspace datasets during a migration

While consolidating datasets into a governed workspace, an administrator updates each DirectQuery/LiveConnection dataset's schedule to a common set of days and times so refreshes happen predictably rather than on scattered frequencies.

## 3. Automating schedule changes with a service principal

An automated governance process running under a service principal profile updates a workspace DirectQuery dataset's refresh schedule to bring it in line with a new policy, without requiring a signed-in user.
