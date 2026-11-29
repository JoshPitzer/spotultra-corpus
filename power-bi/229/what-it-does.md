---
plane: PowerBI
spotultra_id: "229"
operation_id: Goals_(Preview)_GetRefreshHistory
capability: scorecards-goals/goals/get-refresh-history
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 229 — Goals_(Preview)_GetRefreshHistory

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/GetRefreshHistory()` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads the refresh history of one specific goal, identified by `goalId`, on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. A goal whose current or target value is connected to a data source is periodically or on-demand refreshed from that source; this call returns the past record of those refresh attempts for the goal, rather than the goal's own current properties.

Each entry in the history identifies which side of the goal it refreshed — its current value, its target value, or its status — along with when the refresh happened, whether it succeeded or failed, and a specific failure reason when it did not succeed (for example the connected dataset being deleted, the user not being authorized, or the underlying model not being found).

## What it returns or changes

The response is an OData-wrapped `GoalRefreshHistories` object whose `value` array holds one `GoalRefreshHistory` entry per past refresh operation on the goal. Each entry includes `goalId`, `connectionType` (`Current`, `Target`, or `Status`), `status` (one of `NotProcessed`, `Succeeded`, `Failed`, `UserNotFound`, `QueryExecutionError`, `QueryResultError`, `BadQueryResultMetadata`, `EmptyGoalValues`, `ConnectedDatasetDeleted`, `UserNotAuthorized`, `ModelNotFound`, or `ScorecardNotFound`), `timestamp`, `message`, and `rootActivityId`. This is a read-only call — it changes no tenant state.

## Who can call it and at what scope

The result is scoped to a single goal on a single scorecard within a single group (workspace) — not the whole scorecard, and not tenant-wide. The caller needs the delegated scope `Dataset.Read.All` or `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No pagination behavior or rate limit is stated in the spec or documentation for this operation.
