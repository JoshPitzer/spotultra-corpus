---
plane: PowerBI
spotultra_id: "234"
operation_id: GoalValues_(Preview)_DeleteByID
capability: scorecards-goals/goal-values/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 234 — GoalValues_(Preview)_DeleteByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-values.json` — the operation located by `"x-spotultra-spotultra-id": "234"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-values.json` (spec record)

"Deletes a goal value check-in by a UTC day timestamp." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goal-values(preview)/delete-by-id

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})`.
URI parameters, each required and passed in the path: `goalId`, `groupId` and `scorecardId` are uuid strings naming the goal, the workspace and the scorecard, and `timestamp` (date string) picks out the goal value by its timestamp.
Response: `204 No Content` — "Empty response".
