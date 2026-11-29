---
plane: PowerBI
spotultra_id: "227"
operation_id: Goals_(Preview)_DeleteGoalCurrentValueConnection
capability: scorecards-goals/goals/disconnect-current-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalCurrentValueConnection()
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 227 — Goals_(Preview)_DeleteGoalCurrentValueConnection

## Operation

POST `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/DeleteGoalCurrentValueConnection()` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation disconnects the current-value data connection on one specific goal, identified by `goalId`, on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. A goal's current value can be tied to a live data source so it updates automatically; this call severs that link for the "current value" side specifically, without deleting the goal itself and without touching the goal's separate target-value connection.

The call takes no request body — it acts entirely on the goal identified in the path.

## What it returns or changes

On success, this call removes the current-value connection from the targeted goal and returns the updated `Goal` object reflecting that change. The goal itself continues to exist on the scorecard; only its ability to automatically pull a current value from a connected data source is removed.

## Who can call it and at what scope

The effect is scoped to a single goal on a single scorecard within a single group (workspace) — not the whole scorecard, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No rate limit or additional restriction is stated in the spec or documentation for this operation.
