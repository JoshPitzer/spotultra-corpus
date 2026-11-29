---
plane: PowerBI
spotultra_id: "155"
operation_id: Dataflows_UpdateRefreshSchedule
capability: dataflows/refresh-dataflow/update-refresh-schedule
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}/refreshSchedule
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 155 — Dataflows_UpdateRefreshSchedule

## 1. Setting up a nightly refresh for a new dataflow

A team has just built a dataflow and wants its data refreshed automatically every night before the workday starts. Setting a schedule with a single time in the early morning hours, enabled and pointed at the correct time zone, puts the dataflow on that recurring cadence.

## 2. Pausing scheduled refreshes during a source system migration

While a source system is being migrated, an administrator wants to stop a dataflow from automatically refreshing against data that is temporarily unreliable. Updating the schedule with `enabled` set to false pauses the automatic refreshes without touching the dataflow itself.

## 3. Moving a refresh schedule to a new time zone

After a team relocates, their dataflow's refresh times no longer land during off-peak hours in the new time zone. Updating the schedule's `localTimeZoneId` and adjusting the `times` realigns the refresh window to the correct local hours.
