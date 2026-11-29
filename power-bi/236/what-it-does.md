---
plane: PowerBI
spotultra_id: "236"
operation_id: GoalValues_(Preview)_PatchByID
capability: scorecards-goals/goal-values/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 236 — GoalValues_(Preview)_PatchByID

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates one specific value check-in, identified by its UTC day `timestamp`, on the timeline of a goal identified by `goalId` on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. The caller supplies the check-in's properties in the request body, and the service applies those changes to the existing dated snapshot — it does not create a new check-in for a different date, and it does not affect any other check-in on the goal's timeline.

The request body accepts the same fields that appear on a check-in — its `value`, `target`, `trend`, `forecast`, and `status` — letting the caller correct or refine a previously recorded snapshot.

## What it returns or changes

On success, this call changes the properties of the targeted check-in and returns the resulting `GoalValue` object with `timestamp`, `goalId`, `scorecardId`, `createdTime`, `lastModifiedTime`, `value`, `target`, `valueDisplayString`, `targetDisplayString`, `trend`, `forecast`, and `status` reflecting the update.

## Who can call it and at what scope

The effect is scoped to a single check-in on a single goal within a single scorecard and group (workspace) — not the goal's entire timeline, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No rate limit or additional restriction is stated in the spec or documentation for this operation.
