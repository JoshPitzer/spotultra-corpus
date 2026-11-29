---
plane: PowerBI
spotultra_id: "224"
operation_id: Goals_(Preview)_DeleteByID
capability: scorecards-goals/goals/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 224 — Goals_(Preview)_DeleteByID

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently removes one specific goal, identified by `goalId`, from a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. It targets exactly one goal record; it does not affect any sibling or parent goal on the same scorecard, and it does not delete the scorecard itself.

Because the request identifies the goal directly by its own ID, the caller must already know which specific goal is being removed — this operation does not search or filter across the scorecard's goals.

## What it returns or changes

On success, the identified goal is removed from the scorecard. The call returns `204 No Content` with no response body — there is nothing further to read back after the deletion.

## Who can call it and at what scope

The effect is scoped to a single goal on a single scorecard within a single group (workspace) — not the whole scorecard, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. The deletion is not stated to be reversible, and no rate limit or additional restriction is stated in the spec or documentation for this operation.
