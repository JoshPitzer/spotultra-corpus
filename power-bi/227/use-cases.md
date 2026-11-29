---
plane: PowerBI
spotultra_id: "227"
operation_id: Goals_(Preview)_DeleteGoalCurrentValueConnection
capability: scorecards-goals/goals/disconnect-current-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalCurrentValueConnection()
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

## 1. Switching a goal from automatic to manual current-value tracking

A team decides they want to enter a goal's current value manually going forward instead of pulling it from a connected report or dataset. Disconnecting the current-value connection stops the automatic feed so manual check-ins can take over.

## 2. Retiring a data source feeding a goal's current value

A dataset or report that was feeding a goal's current value is being decommissioned. Disconnecting the goal's current-value connection cleanly severs that link before the underlying source is removed.

## 3. Troubleshooting a goal whose current value keeps failing to refresh

A goal's current-value connection is repeatedly failing and needs to be reset. Disconnecting the current-value connection removes the problematic link so a new connection or manual values can be set up in its place.
