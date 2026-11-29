---
plane: PowerBI
spotultra_id: "238"
operation_id: GoalNotes_(Preview)_DeleteByID
capability: scorecards-goals/goal-notes/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 238 — GoalNotes_(Preview)_DeleteByID

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently removes one specific note, identified by `noteId`, from a value check-in identified by its UTC day `timestamp`, on a goal identified by `goalId` on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. It targets exactly that one note; it does not affect any other note on the same check-in, and it does not delete the check-in or the goal itself.

Because the request identifies the note directly by its own ID (in addition to the check-in's timestamp), the caller must already know which specific note is being removed.

## What it returns or changes

On success, the identified note is removed from the check-in. The call returns `204 No Content` with no response body — there is nothing further to read back after the deletion.

## Who can call it and at what scope

The effect is scoped to a single note on a single check-in, goal, scorecard, and group (workspace) — not the whole check-in, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. The deletion is not stated to be reversible, and no rate limit or additional restriction is stated in the spec or documentation for this operation.
