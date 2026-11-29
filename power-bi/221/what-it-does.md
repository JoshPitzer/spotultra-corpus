---
plane: PowerBI
spotultra_id: "221"
operation_id: Scorecards_(Preview)_MoveGoals
capability: scorecards-goals/scorecards/move-goals
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 221 — Scorecards_(Preview)_MoveGoals

## Operation

POST `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation moves a goal within one specific scorecard, changing its rank (its position among sibling goals) and/or its parent (which goal it's nested under in the scorecard's goal hierarchy). It does not create, delete, or edit any goal's own values, targets, or status — it only repositions an existing goal within the scorecard's structure.

The caller identifies the goal to move and, as validation, its current parent id — confirming the caller's understanding of where the goal currently sits. The caller can then optionally specify a new parent, a new previous-sibling, and/or a new next-sibling (each again validated by the goal's current parent id), to describe exactly where the moved goal should land. Supported scenarios documented include changing a goal's parent and reversing the rank order of goals.

## What it returns or changes

This is a write operation: it changes the `rank` and/or `parentId` of the specified goal within the scorecard, affecting the ordering and nesting of goals as displayed on the scorecard. On success it returns `204 No Content` with no response body.

## Who can call it and at what scope

The move is scoped to goals within one specific scorecard, identified by `scorecardId`, inside one specific named workspace (group) identified by `groupId` in the path — not a bulk operation across scorecards and not tenant-wide. The caller needs the delegated scope Dataset.ReadWrite.All.

## Limitations

None stated beyond the required scope. This is a Preview operation, as indicated by "(Preview)" in its name.
