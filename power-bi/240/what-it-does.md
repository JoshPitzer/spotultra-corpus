---
plane: PowerBI
spotultra_id: "240"
operation_id: GoalsStatusRules_(Preview)_Delete
capability: scorecards-goals/goal-status-rules/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 240 — GoalsStatusRules_(Preview)_Delete

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation removes the status rule definitions from one specific goal within one specific scorecard. Status rules are the conditions (comparing a goal's field, such as `Value`, `Timestamp`, or `Change`, against a threshold) that determine which status — Not started, On track, At risk, Behind, Overdue, or Completed — a goal's check-ins are automatically assigned. Deleting the rules removes that automatic status-computation logic from the targeted goal entirely.

This operation only affects the named goal's status rules; it does not delete the goal itself, its values, or the scorecard it belongs to.

## What it returns or changes

This is a write operation: it removes the status rule definitions (the `rules` list and the `defaultOutput`) currently attached to the specified goal. On success it returns `204 No Content` with an empty response body — there is no confirmation payload describing what was removed.

## Who can call it and at what scope

The deletion is scoped to the status rules of one specific goal, identified by `goalId`, within one specific scorecard, identified by `scorecardId`, within one specific named workspace (group) identified by `groupId` in the path — not a bulk operation and not tenant-wide. The caller needs the delegated scope Dataset.ReadWrite.All.

## Limitations

None stated beyond the required scope. This is a Preview operation, as indicated by "(Preview)" in its name.
