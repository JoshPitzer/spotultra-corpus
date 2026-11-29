---
plane: PowerBI
spotultra_id: "234"
operation_id: GoalValues_(Preview)_DeleteByID
capability: scorecards-goals/goal-values/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 234 — GoalValues_(Preview)_DeleteByID

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently removes one specific value check-in, identified by its UTC day `timestamp`, from the timeline of a goal identified by `goalId` on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. It targets exactly one dated snapshot on that goal's timeline; it does not affect any other check-in recorded for the goal, and it does not delete the goal itself.

Because the request identifies the check-in directly by its day timestamp, the caller must already know which specific date's check-in is being removed.

## What it returns or changes

On success, the identified check-in is removed from the goal's timeline. The call returns `204 No Content` with no response body — there is nothing further to read back after the deletion.

## Who can call it and at what scope

The effect is scoped to a single check-in on a single goal within a single scorecard and group (workspace) — not the goal's entire timeline, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. The deletion is not stated to be reversible, and no rate limit or additional restriction is stated in the spec or documentation for this operation.
