---
plane: PowerBI
spotultra_id: "228"
operation_id: Goals_(Preview)_DeleteGoalTargetValueConnection
capability: scorecards-goals/goals/disconnect-target-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalTargetValueConnection()
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 228 — Goals_(Preview)_DeleteGoalTargetValueConnection

## 1. Switching a goal from automatic to manual target-value tracking

A team decides they want to set a goal's target value manually going forward instead of pulling it from a connected report or dataset. Disconnecting the target-value connection stops the automatic feed so a fixed or manually updated target can take over.

## 2. Retiring a data source feeding a goal's target value

A dataset or report that was feeding a goal's target value is being decommissioned. Disconnecting the goal's target-value connection cleanly severs that link before the underlying source is removed.

## 3. Troubleshooting a goal whose target value keeps failing to refresh

A goal's target-value connection is repeatedly failing and needs to be reset. Disconnecting the target-value connection removes the problematic link so a new connection or a manual target can be set up in its place.
