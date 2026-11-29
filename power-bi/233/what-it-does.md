---
plane: PowerBI
spotultra_id: "233"
operation_id: GoalValues_(Preview)_Post
capability: scorecards-goals/goal-values/create
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 233 — GoalValues_(Preview)_Post

## Operation

POST `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a new value check-in for one specific goal, identified by `goalId`, on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. A check-in is a dated snapshot of the goal's progress on a given UTC day; posting one adds a new snapshot to the goal's timeline rather than modifying an existing one.

The only required field is the `timestamp` identifying which UTC day (with the time portion zeroed) the check-in represents. Everything else is optional: the goal's `value` (current value) and `target` (target value) as of that day, its `trend`, a `forecast`, and a `status` ID describing progress (from 0 "Not started" through 5 "Completed").

## What it returns or changes

On success, this call adds a new `GoalValue` check-in to the goal's timeline for the given timestamp and returns that created object, including its `goalId`, `scorecardId`, `createdTime`, and `lastModifiedTime` alongside the supplied `value`, `target`, `trend`, `forecast`, and `status`.

## Who can call it and at what scope

The effect is scoped to a single goal on a single scorecard within a single group (workspace) — the new check-in is added only to that goal's own timeline, not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No rate limit or additional restriction is stated in the spec or documentation for this operation.
