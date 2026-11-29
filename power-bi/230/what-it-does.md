---
plane: PowerBI
spotultra_id: "230"
operation_id: Goals_(Preview)_RefreshGoalCurrentValue
capability: scorecards-goals/goals/refresh-current-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalCurrentValue()
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

## Operation

POST `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalCurrentValue()` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation schedules a refresh of the connected current value of one specific goal, identified by `goalId`, on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. It applies only to a goal whose current value is tied to a connected data source; calling it asks the service to pull a fresh current value through that existing connection rather than establishing or removing the connection itself.

The refresh is scheduled rather than performed synchronously — the call requests that the refresh happen, and the outcome of that specific refresh attempt can subsequently be reviewed through the goal's refresh history.

## What it returns or changes

On success, this call schedules an asynchronous refresh of the goal's connected current value and returns `202 Accepted` with no response body. The tenant-state effect is that a new refresh of the current value is queued for the goal; the resulting current value and a corresponding refresh-history entry appear once that scheduled refresh completes.

## Who can call it and at what scope

The effect is scoped to a single goal on a single scorecard within a single group (workspace) — not the whole scorecard, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. Because the refresh is scheduled asynchronously (`202 Accepted`), this call does not itself confirm the refresh succeeded — a separate check is needed for that. No rate limit or additional restriction is stated in the spec or documentation for this operation.
