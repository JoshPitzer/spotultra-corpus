---
plane: PowerBI
spotultra_id: "229"
operation_id: Goals_(Preview)_GetRefreshHistory
capability: scorecards-goals/goals/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 229 — Goals_(Preview)_GetRefreshHistory

## 1. Diagnosing why a connected goal's value looks out of date

A goal's current value hasn't changed in a while even though the underlying data has. Reading its refresh history shows the timestamps and statuses of recent refresh attempts, revealing whether refreshes are failing rather than simply not scheduled.

## 2. Investigating a specific refresh failure reason

A goal's refresh is failing and someone needs to know exactly why before fixing it. Reading the refresh history returns the failure status — such as `UserNotAuthorized`, `ModelNotFound`, or `ConnectedDatasetDeleted` — along with a descriptive message for the failed attempt.

## 3. Comparing current-value and target-value refresh reliability

Someone wants to know whether a goal's current-value connection or its target-value connection has been the source of recent problems. Reading the refresh history returns entries tagged by `connectionType`, making it possible to see each side's recent outcomes separately.
